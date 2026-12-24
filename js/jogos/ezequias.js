/* O rei Ezequias (2 Reis 18–20; 2 Crônicas 29–32). A guerra não aparece: só a ameaça, a oração e a cidade em paz. Etapas:
   1. As portas abertas (2 Crônicas 29:3). 2. A limpeza do templo (29:15-17), com Painel.tocar. 3. Um rei que confiava (2 Reis 18:5).
   4. A água da cidade (2 Crônicas 32:2-4). 5. O túnel (2 Reis 20:20; 2 Crônicas 32:30), com Painel.tocar. 6. Como se acharam no escuro?
   7. A carta (2 Reis 19:9-13). 8. O que fazer com a carta? (19:14). 9. A oração (19:15-19), com Painel.montar.
   10. A resposta (19:20, 32-36). 11. O rei doente (20:1-6). 12. A pasta de figos (20:7). 13. A sombra que voltou (20:8-11), com Painel.tocar.
   14. Para pensar (Filipenses 4:6-7). 15. Quem foi quem, com Painel.ligar.
   Época: por volta de 701 a.C., em Jerusalém. O túnel existe até hoje: tem 533 metros, da fonte de Giom ao tanque de Siloé. Uma
   inscrição achada na parede, em 1880, conta que duas turmas cavaram uma ao encontro da outra e ouviram as vozes através da rocha. */
Jogos.registrar('ezequias', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const O_REI = { c: '#2f6a9a', b: '#e3b23c', k: 1, h: 0, d: true, r: 1 };
  const REI = (s, a, f, mais) => R.veste(D.P(0, 0, Object.assign({}, O_REI, { a: a || 'baixo', s, f })), R.LISTRAS + R.barra('#1d4668', '#f2cf5b') + R.xale('#f4e6bf', '#2f6a9a') + (mais || ''));
  const ISAIAS = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#7a5a9a', b: '#d9b13b', k: 1, h: 3, d: true, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#4f3570', '#e8d6a8') + (mais || ''));
  const LEVITA = (i, s, a, f, mais) => R.veste(D.P(0, 0, { c: '#f7f3e8', b: ['#3a6aa0', '#8a3f7a', '#3f8a6a'][i % 3], k: 1 + i % 2, h: i % 2, d: true, u: '#fbf8ef', a: a || 'baixo', s, f }), R.barra(['#3a6aa0', '#8a3f7a', '#3f8a6a'][i % 3], '#f2cf5b') + (mais || ''));
  const GENTE = (i, s, a, f) => { const m = i % 2; return R.veste(D.P(0, 0, { c: ['#a8683a', '#4f7a9a', '#6b8a5a', '#b5533c', '#7f6bb0', '#c9a24a'][i % 6], b: '#5a3a1c', m, v: m ? ['#e9d8b4', '#f1ead6'][(i >> 1) % 2] : 0, u: !m && i % 4 === 0 ? '#efe3c8' : 0, k: 1 + (i >> 1) % 2, h: i % 3, d: !m, a: a || 'baixo', s, f }), R.barra('#5a3a2a', '#eadbb0')); };
  /* mensageiro assírio: barba em cachos, faixa na testa, túnica com franjas */
  const ASSIRIO = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#9a3f3a', b: '#e3b23c', k: 1, h: '#241712', d: true, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#5a1f24', '#f2cf5b') + '<path d="M-8.600 -45 L-6.600 -29 Q0 -26.500 6.600 -29 L8.600 -45 Q5 -40 2.500 -41 Q0 -39.500 -2.500 -41 Q-5 -40 -8.600 -45Z" fill="#241712" ' + F + '/><path d="M-10.300 -51 Q0 -55.500 10.300 -51 V-56 Q0 -60.500 -10.300 -56Z" fill="#e3b23c" ' + F + '/>' + (mais || ''));
  const CARTA = (x, y, s) => g(x, y, s, '<path d="M-14 -9 H14 V9 H-14Z" fill="#f4e6bf" ' + F + '/><path d="M-17 -10 q3 -3 6 0 v20 q-3 3 -6 0Z M17 -10 q-3 -3 -6 0 v20 q3 3 6 0Z" fill="#d9bd88" ' + F + '/><path d="M-7 -4 h14 M-7 0 h14 M-7 4 h9" stroke="#8a6a3a" stroke-width="1.500"/>');
  const CORTINAS = '<path d="M14 0 H44 V126 Q30 136 14 126Z M276 0 H306 V126 Q290 136 276 126Z" fill="#2f6a9a" ' + K + '/><path d="M22 0 V128 M284 0 V128" stroke="#f2cf5b" stroke-width="2"/>';
  const PALACIO = (noite) => '<rect width="320" height="200" fill="#e8d2a0"/>' + R.muro(0, 150, 320, 150, noite ? '#c9b48c' : '#e8d2a0') + '<path d="M122 108 V52 Q160 24 198 52 V108Z" fill="' + (noite ? '#2b3a63' : '#aee0f5') + '" ' + K + '/><path d="M124 96 Q160 82 196 94 V107 H124Z" fill="' + (noite ? '#3f5048' : '#c3cf92') + '"/><path d="M114 114 h92 v-7 h-92Z" fill="#c9a66a" ' + F + '/>' + CORTINAS + '<rect y="150" width="320" height="50" fill="#b98f5a"/><path d="M0 150 H320" ' + K + '/><path d="M0 167 H320 M0 185 H320 M60 150 L46 200 M160 150 V200 M260 150 L274 200" stroke="#97703f" stroke-width="1.400"/>';
  /* dentro do templo: paredes de cedro cobertas de ouro, com palmeiras (1 Reis 6:29) */
  const PALMA = (x) => g(x, 108, 1, '<path d="M0 26 V-6" stroke="#b5852a" stroke-width="4" stroke-linecap="round"/><path d="M0 -6 q-16 -2 -17 9 M0 -6 q16 -2 17 9 M0 -7 q-12 -13 -19 -4 M0 -7 q12 -13 19 -4 M0 -8 V-22" stroke="#b5852a" stroke-width="2.800" fill="none" stroke-linecap="round"/>');
  const SANTO = (luz) => '<rect width="320" height="200" fill="' + (luz ? '#e8bf62' : '#b8954e') + '"/><path d="M0 14 H320" stroke="#22303c" stroke-width="12"/><path d="M0 14 H320" stroke="#c9963a" stroke-width="8"/>' + [30, 88, 232, 290].map(PALMA).join('') + '<path d="M0 56 H320 M0 142 H320" stroke="#c9963a" stroke-width="3"/><path d="M118 148 V26 H202 V148Z" fill="#5a3a8a" ' + K + '/><path d="M132 26 V148 M146 26 V148 M160 26 V148 M174 26 V148 M188 26 V148" stroke="#3f2768" stroke-width="2"/><path d="M118 60 H202 M118 104 H202" stroke="#c8402f" stroke-width="4"/><path d="M112 26 H208" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M112 26 H208" stroke="#e3b23c" stroke-width="4" stroke-linecap="round"/><rect y="148" width="320" height="52" fill="#b5793a"/><path d="M0 148 H320" ' + K + '/><path d="M0 164 H320 M0 182 H320 M70 148 V164 M190 148 V164 M130 164 V182 M250 164 V182 M60 182 V200 M200 182 V200" stroke="#8a5626" stroke-width="1.500"/>';
  /* Jerusalém vista do vale, com a muralha e o templo no alto */
  const CIDADE = (ceu) => D.ceu(ceu || 'day') + (ceu === 'night' ? D.estrelas(30, 5, 60) : '') + D.morros(100, ceu === 'night' ? '#4a5a76' : '#c9cf9a', ceu === 'night' ? '#38493f' : '#aebf7c') + '<path d="M20 170 Q40 96 110 88 H222 Q286 98 300 170Z" fill="#c9b27a" ' + K + '/>' + g(206, 92, .5, '<path d="M-42 0 V-66 H42 V0Z" fill="#f3e6c8" ' + K + '/><path d="M-48 -66 v-9 H48 v9Z" fill="#e8b23a" ' + K + '/><path d="M-13 0 V-46 H13 V0Z" fill="#c9962e" ' + K + '/>') + E.casa(104, 96, 26, 22, '#e6cd9c') + E.casa(130, 94, 28, 28, '#d9bd88') + E.casa(84, 104, 24, 18, '#f1dcae') + E.casa(236, 100, 26, 20, '#e6cd9c') + R.muro(48, 130, 224, 30, '#e6d6ae', true) + '<path d="M150 130 V114 a9 9 0 0 1 18 0 V130Z" fill="#5a3a22" ' + F + '/>';

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: R.templo('gold') + D.raios(160, 80, '#fff', .3) + g(100, 194, 1, LEVITA(0, 1.45, 'cima')) + g(160, 196, 1, REI(1.7, 'abertos')) + g(226, 194, 1, LEVITA(1, 1.45, 'cima', true)) + g(284, 190, 1, GENTE(1, 1.25, 'segura', true)),
        titulo: T('O rei Ezequias'), fala: T('Ezequias tinha vinte e cinco anos quando começou a reinar em Judá. O pai dele tinha fechado as portas do templo. Mas Ezequias amava a Deus e, logo no primeiro mês, mandou abrir as portas de novo!'), ref: '2 Crônicas 29:1-3', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const TEIA = (x, y, s) => g(x, y, s, '<path d="M-18 -18 L16 14 M-18 -2 L18 -2 M-18 -18 L4 18 M-18 -18 L18 -14" stroke="#fff" stroke-width="1.500" opacity=".95"/><path d="M-4 -17 Q-6 -6 -14 0 M6 -16 Q4 2 -8 8 M15 -14 Q14 10 0 14" stroke="#fff" stroke-width="1.500" fill="none" opacity=".95"/>');
      const SUJO = [
        ['Uma teia de aranha', 34, 40, () => TEIA(34, 40, 1)], ['Vasos caídos', 84, 178, () => g(84, 184, 1, '<g transform="rotate(78)">' + E.jarro(0, 10, .7, '#b56a3c') + '</g><path d="M10 -4 l8 -5 l3 8Z M22 0 l7 -2 l-1 6Z" fill="#c9774a" ' + F + '/>')],
        ['Poeira no chão', 234, 184, () => '<path d="M206 192 Q214 176 226 182 Q234 168 246 180 Q258 178 262 192Z" fill="#9a8a72" ' + F + '/><path d="M218 186 h6 M236 180 h7 M246 188 h6" stroke="#6b5d48" stroke-width="1.500"/>'], ['A lâmpada apagada', 262, 118, () => g(262, 134, 1, '<path d="M-14 0 H14 M0 0 V-22" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M-14 0 H14 M0 0 V-22" stroke="#8a7a52" stroke-width="3" stroke-linecap="round"/><path d="M-11 -22 H11 Q9 -30 0 -30 Q-9 -30 -11 -22Z" fill="#8a7a52" ' + F + '/>')],
        ['Madeira quebrada', 156, 186, () => '<path d="M132 192 L172 178 M138 178 L178 192" stroke="#22303c" stroke-width="8" stroke-linecap="round"/><path d="M132 192 L172 178 M138 178 L178 192" stroke="#8a5a32" stroke-width="4.600" stroke-linecap="round"/>'], ['Outra teia de aranha', 288, 44, () => g(288, 44, [-1, 1], TEIA(0, 0, 1))]].slice(0, [4, 5, 6][nv]);
      await Painel.tocar(el, { sub: T('Limpeza no templo'), ref: '2 Crônicas 29:15-17', titulo: T('Ajude a limpar a casa do Senhor'), total: SUJO.length,
        texto: T('Os sacerdotes e os levitas tiraram tudo o que estava sujo e quebrado. Toque em cada coisa para limpar e arrumar.'),
        fim: { titulo: T('Tudo limpo e brilhando!'), texto: T('Foram dezesseis dias de trabalho. Depois o povo se reuniu e cantou de alegria.') },
        desenho: (n, feitos) => ({ fundo: SANTO(n >= SUJO.length) + (n >= SUJO.length ? D.raios(160, 60, '#fff', .35) : '') + (feitos.includes(3) ? g(262, 134, 1, '<path d="M-14 0 H14 M0 0 V-22" stroke="#22303c" stroke-width="6" stroke-linecap="round"/><path d="M-14 0 H14 M0 0 V-22" stroke="#e3b23c" stroke-width="3" stroke-linecap="round"/>') + R.lampada(262, 112, 1) : '') + (feitos.includes(1) ? E.jarro(84, 192, .7, '#c9774a') : '') + g(44, 162, 1, LEVITA(0, 1.05, 'aponta')) + g(196, 164, 1, LEVITA(1, 1.05, n >= SUJO.length ? 'cima' : 'segura', true)),
          alvos: SUJO.map((p, i) => ({ i, nome: T(p[0]), area: [p[1] - 27, p[2] - 25, 54, 46], svg: '<circle class="an-pulsa" cx="' + p[1] + '" cy="' + p[2] + '" r="22" fill="#ffd54a" opacity=".45"/>' + p[3]() })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PALACIO() + g(120, 195, 1, REI(1.75, 'ora')) + g(228, 195, 1, ISAIAS(1.65, 'segura', true, CARTA(4, -24, .7))),
        sub: T('Um rei diferente'), pergunta: T('A Bíblia diz que não houve outro rei de Judá como Ezequias. Por quê?'),
        opcoes: [T('Porque ele confiava no Senhor'), T('Porque ele era o mais rico'), T('Porque ele tinha o maior palácio')], certa: 0, ref: '2 Reis 18:5-6',
        explica: T('Ele ficou perto de Deus e obedeceu aos mandamentos. O profeta Isaías era seu amigo e conselheiro.') });
      if (!c.vivo()) return;
      const FONTE = '<path d="M0 196 V170 Q10 150 34 152 Q58 154 62 174 L66 200 H0Z" fill="#a8977a" ' + K + '/><path d="M10 196 V178 Q18 164 32 166 Q46 168 48 182 V200 H10Z" fill="#3f3a40" ' + F + '/><path d="M14 190 Q50 182 104 196 L110 200 H12Z" fill="#4a97cc" ' + F + '/><g class="jg-onda"><path d="M30 193 q8 -3 16 0 M64 194 q8 -3 16 0" stroke="#e2f3fc" stroke-width="1.600" fill="none"/></g>';
      await Painel.conversa(el, { arte: CIDADE() + '<path d="M0 168 Q160 152 320 168 V200 H0Z" fill="#b9bd7c" ' + K + '/>' + FONTE + g(166, 196, 1, REI(1.5, 'aponta', true)) + g(224, 195, 1, GENTE(0, 1.4, 'segura', true)) + g(276, 194, 1, GENTE(2, 1.35, 'aponta', true)),
        titulo: T('A água ficava do lado de fora'), fala: T('O rei da Assíria, o mais forte daquele tempo, vinha com um exército enorme. Jerusalém tinha muralha, mas a fonte de água, chamada Giom, ficava fora dela. Como o povo ia beber? Ezequias teve uma ideia: levar a água para dentro por baixo da terra!'), ref: '2 Crônicas 32:2-4', botao: T('Cavar o túnel') });
      if (!c.vivo()) return;
      /* o túnel em corte: uma turma sai da fonte e a outra da cidade */
      const NT = [6, 8, 8][nv], LT = 204 / NT, BX = (i) => 58 + i * LT, BY = (i) => 126 + Math.round(i / (NT - 1) * 5);
      const ORDEM = Array.from({ length: NT }, (_, k) => k % 2 ? NT - 1 - (k >> 1) : k >> 1);
      const MINEIRO = (x, y, f) => g(x, y, f ? [-1, 1] : 1, R.veste(D.P(0, 0, { c: '#8f6a3f', b: '#4a3018', k: 1, h: 0, d: true, a: 'aponta', s: .56 }), '') + '<path d="M11 -30 L20 -13" stroke="#22303c" stroke-width="4" stroke-linecap="round"/><path d="M11 -30 L20 -13" stroke="#8a5a32" stroke-width="2" stroke-linecap="round"/><path d="M4 -29 Q12 -37 21 -30" stroke="#22303c" stroke-width="4.600" fill="none" stroke-linecap="round"/><path d="M4 -29 Q12 -37 21 -30" stroke="#9aa4ad" stroke-width="2.400" fill="none" stroke-linecap="round"/>');
      await Painel.tocar(el, { sub: T('O túnel de Ezequias'), ref: '2 Reis 20:20', titulo: T('Cave dos dois lados'), total: NT,
        texto: T('Uma turma começou na fonte, e a outra, dentro da cidade. Toque na pedra que brilha para abrir o caminho até as duas se encontrarem.'),
        fim: { titulo: T('Eles se encontraram, e a água correu!'), texto: T('A água da fonte entrou na cidade por baixo da rocha. O túnel existe até hoje e tem mais de quinhentos metros!') },
        desenho: (n, feitos) => {
          const fim = n >= NT, prox = ORDEM[n], esq = Math.ceil(n / 2), dir = NT - (n >> 1);
          const cava = (i) => '<rect x="' + (BX(i) - 1.5) + '" y="' + (BY(i) - 20) + '" width="' + (LT + 3) + '" height="40" fill="#33283a"/>';
          const agua = '<path d="M16 145 L58 142 ' + Array.from({ length: NT }, (_, i) => 'L' + BX(i) + ' ' + (BY(i) + 15) + ' L' + (BX(i) + LT) + ' ' + (BY(i) + 15)).join(' ') + ' L304 146" stroke="#4a97cc" stroke-width="10" fill="none" stroke-linejoin="round"/><path class="jg-onda" d="M70 141 q8 -3 16 0 M150 143 q8 -3 16 0 M222 145 q8 -3 16 0" stroke="#e2f3fc" stroke-width="1.800" fill="none"/>';
          return { fundo: D.ceu('day') + '<path d="M0 88 Q20 74 56 72 L96 56 H320 V200 H0Z" fill="#bba67c" ' + K + '/><path d="M0 104 Q60 88 120 94 T320 86 M0 172 Q90 160 170 172 T320 166" stroke="#a08a5e" stroke-width="3" fill="none"/><path d="M26 184 q10 -5 20 0 M110 186 q10 -5 20 0 M206 184 q10 -5 20 0 M150 76 q8 -4 16 0 M286 182 q8 -4 16 0" stroke="#a08a5e" stroke-width="2.400" fill="none"/>' +
              R.muro(108, 56, 212, 20, '#e6d6ae', true) + E.casa(150, 36, 26, 20, '#e6cd9c') + E.casa(186, 36, 30, 26, '#d9bd88') + E.casa(228, 36, 24, 18, '#f1dcae') + E.casa(262, 36, 30, 24, '#e6cd9c') +
              '<path d="M12 104 Q34 92 58 106 V150 H12Z M262 106 H308 V150 H262Z" fill="#33283a" ' + F + '/><path d="M274 106 V58 H298 V106" fill="#33283a" ' + F + '/><path d="M12 142 H58 V152 H12Z' + (fim ? ' M262 142 H308 V152 H262Z' : '') + '" fill="#4a97cc"/>' + feitos.map((k) => cava(ORDEM[k] === undefined ? k : ORDEM[k])).join('') + (fim ? agua : '') +
              (fim ? g(284, 144, 1, GENTE(0, .62, 'cima')) + g(34, 143, 1, D.P(0, 0, { c: '#8f6a3f', b: '#4a3018', k: 1, h: 0, d: true, a: 'cima', s: .56 })) : MINEIRO(esq ? BX(esq - 1) + LT / 2 - 3 : 42, esq ? BY(esq - 1) + 19 : 142) + MINEIRO(dir < NT ? BX(dir) + LT / 2 + 3 : 280, dir < NT ? BY(dir) + 19 : 144, true)),
            alvos: fim ? [] : [{ i: n, nome: T('Uma pedra do túnel'), area: [BX(prox) - 10, BY(prox) - 28, LT + 20, 56], svg: '<rect class="an-pulsa" x="' + BX(prox) + '" y="' + (BY(prox) - 20) + '" width="' + LT + '" height="40" rx="5" fill="#ffd98a" ' + F + '/><path d="M' + (BX(prox) + LT * .3) + ' ' + (BY(prox) - 10) + ' l6 8 l-5 7 l6 8" stroke="#a87a34" stroke-width="2" fill="none"/>' }] };
        } });
      if (!c.vivo()) return;
      const DENTRO = '<rect width="320" height="200" fill="#4a3c44"/><path d="M0 0 H320 V34 Q250 60 160 48 T0 40Z M0 200 V166 Q80 156 160 168 T320 162 V200Z" fill="#6b5a58" ' + K + '/><path d="M30 60 l10 8 M80 84 l12 -5 M230 70 l12 7 M286 96 l-10 8 M40 130 l12 4 M270 136 l12 -5" stroke="#6b5a58" stroke-width="3" stroke-linecap="round"/>';
      erros += await Painel.escolha(el, { arte: DENTRO + '<path d="M150 46 Q144 90 152 122 T148 168 H172 Q178 130 170 100 T174 48Z" fill="#8a7468" ' + K + '/><path d="M152 80 l10 8 -6 10 12 8" stroke="#ffd98a" stroke-width="2.600" fill="none"/>' + R.lampada(50, 74, .8) + R.lampada(262, 74, .8) + '<path d="M36 76 h30 v5 h-30Z M250 76 h30 v5 h-30Z" fill="#8a5a32" ' + F + '/>' + g(94, 190, 1, D.P(0, 0, { c: '#8f6a3f', b: '#4a3018', k: 1, h: 0, d: true, a: 'aponta', s: 1.5 })) + g(228, 190, 1, D.P(0, 0, { c: '#6f7f5a', b: '#4a3018', k: 2, h: 1, d: true, a: 'aponta', s: 1.5, f: 1 })) + '<g class="an-pulsa"><path d="M124 118 q6 6 0 14 M132 112 q10 12 0 26 M196 118 q-6 6 0 14 M188 112 q-10 12 0 26" stroke="#ffe9a8" stroke-width="2.600" fill="none" stroke-linecap="round"/></g>',
        sub: T('No escuro, dentro da rocha'), pergunta: T('Ninguém tinha mapa nem lanterna. Uma inscrição achada na parede do túnel conta como as duas turmas se encontraram. Como foi?'),
        opcoes: [T('Ouviram as vozes umas das outras através da pedra'), T('Seguiram um passarinho'), T('Olharam para as estrelas')], certa: 0, ref: '2 Crônicas 32:30',
        explica: T('A inscrição não está na Bíblia, mas foi encontrada em 1880, no túnel que a Bíblia menciona. Ela mostra que a história aconteceu de verdade!') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: PALACIO() + g(88, 196, 1, REI(1.7, 'segura', false, CARTA(3, -25, .75))) + g(206, 195, 1, ASSIRIO(1.6, 'aponta', true)) + g(272, 193, 1, ASSIRIO(1.45, 'baixo', true)),
        titulo: T('Uma carta assustadora'), fala: T('O rei da Assíria mandou mensageiros com uma carta: "Não acredite que o seu Deus vai salvar Jerusalém. Nós já vencemos todos os outros reinos!" Ezequias leu tudo, do começo ao fim. O coração dele ficou apertado.'), ref: '2 Reis 19:9-14', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: PALACIO() + D.raios(160, 90, '#fff', .16) + g(160, 196, 1, REI(1.8, 'segura', false, CARTA(3, -25, .75))),
        sub: T('E agora?'), pergunta: T('O que Ezequias fez com a carta?'),
        opcoes: [T('Levou ao templo e a abriu diante de Deus'), T('Rasgou e respondeu com raiva'), T('Escondeu e não contou a ninguém')], certa: 0, ref: '2 Reis 19:14',
        explica: T('Foi como dizer: "Senhor, olha só o que está acontecendo!" A gente também pode mostrar os problemas a Deus.') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: SANTO(true) + E.luz(160, .3) + E.ajoelhado(118, 192, 1.6, O_REI.c, REI(1, 'ora')) + g(204, 186, 1, '<path d="M-34 6 L-24 -14 H36 L30 6Z" fill="#f4e6bf" ' + K + '/><path d="M-36 7 L-26 -15 M32 7 L38 -15" stroke="#22303c" stroke-width="6.500" stroke-linecap="round"/><path d="M-36 7 L-26 -15 M32 7 L38 -15" stroke="#d9bd88" stroke-width="3.600" stroke-linecap="round"/><path d="M-16 -9 H26 M-19 -3 H25 M-21 2 H12" stroke="#8a6a3a" stroke-width="1.800"/>'),
        sub: T('Diante do Senhor'), titulo: T('Monte a oração de Ezequias'), texto: T('Ele abriu a carta no chão do templo e orou. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Senhor, nosso Deus,'), T('salva-nos,'), T('para que todos saibam que só tu és Deus.')] : [T('Senhor, nosso Deus,'), T('eu te peço: salva-nos,'), T('para que todos os reinos saibam'), T('que só tu és Deus.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CIDADE('dawn') + D.sol(52, 48, 15) + '<path d="M0 164 Q160 150 320 164 V200 H0Z" fill="#b9bd7c" ' + K + '/>' + g(62, 194, 1, GENTE(0, 1.3, 'cima')) + g(112, 196, 1, REI(1.55, 'cima')) + g(196, 196, 1, ISAIAS(1.6, 'aponta')) + g(262, 194, 1, GENTE(1, 1.3, 'cima', true)),
        sub: T('Deus respondeu'), pergunta: T('O profeta Isaías mandou um recado de Deus: "Eu ouvi a sua oração." E o que Deus prometeu sobre o rei da Assíria?'),
        opcoes: [T('Que ele não entraria na cidade e voltaria pelo mesmo caminho'), T('Que ele moraria em Jerusalém'), T('Que ele ganharia o templo')], certa: 0, ref: '2 Reis 19:20,32-34',
        explica: T('Naquela mesma noite, o anjo do Senhor defendeu a cidade. O rei da Assíria foi embora, e Jerusalém ficou em paz (2 Reis 19:35-36).') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: PALACIO(true) + R.cama(200, 184, 1.35, '#2f6a9a', true) + g(76, 196, 1, ISAIAS(1.65, 'abertos')) + '<path d="M276 122 h34 v5 h-34Z" fill="#8a5a32" ' + F + '/>' + R.lampada(290, 120, .9),
        titulo: T('O rei ficou doente'), fala: T('Ezequias ficou muito doente. Ele virou o rosto para a parede, chorou e orou. Isaías já estava saindo quando Deus o mandou voltar com esta resposta: "Eu ouvi a sua oração e vi as suas lágrimas. Vou curar você. Você vai viver mais quinze anos."'), ref: '2 Reis 20:1-6', botao: T('Continuar') });
      if (!c.vivo()) return;
      const FIGO = (x, y, s) => g(x, y, s, '<path d="M0 -13 Q3 -8 8 -3 Q12 6 4 10 Q0 12 -4 10 Q-12 6 -8 -3 Q-3 -8 0 -13Z" fill="#7a4a86" ' + F + '/><path d="M0 -13 v-5 M-3 -4 q-3 5 -1 10" stroke="#e8d6f0" stroke-width="1.500" fill="none"/>');
      erros += await Painel.escolha(el, { arte: PALACIO() + R.cama(210, 184, 1.3, '#2f6a9a', true) + g(60, 196, 1, ISAIAS(1.6, 'aponta')) + g(124, 194, 1, GENTE(1, 1.4, 'segura', false)) + g(128, 158, 1, '<path d="M-22 0 H22 Q20 10 8 11 H-8 Q-20 10 -22 0Z" fill="#cba66a" ' + F + '/>' + FIGO(-10, -5, .75) + FIGO(2, -7, .8) + FIGO(13, -5, .7)),
        sub: T('Um remédio simples'), pergunta: T('Isaías mandou colocar uma coisa em cima da ferida do rei. O que era?'),
        opcoes: [T('Uma pasta de figos'), T('Uma pedra preciosa'), T('Um pano de ouro')], certa: 0, ref: '2 Reis 20:7',
        explica: T('Foi Deus quem curou, e usou um remédio daquele tempo. Orar e também tomar o remédio combinam muito bem!') });
      if (!c.vivo()) return;
      /* a escada de Acaz: a sombra sobe os degraus de volta, um a um */
      const DG = Array.from({ length: 10 }, (_, i) => [92 + i * 17, 168 - i * 9]);
      await Painel.tocar(el, { sub: T('O sinal da sombra'), ref: '2 Reis 20:8-11', titulo: T('Faça a sombra voltar dez degraus'), total: 10,
        texto: T('O rei Acaz tinha feito uma escada que marcava as horas com a sombra do sol. Deus fez a sombra andar para trás! Toque no sol dez vezes.'),
        fim: { titulo: T('Dez degraus para trás!'), texto: T('Só Deus pode fazer isso. Ezequias viu o sinal e teve certeza de que ia ficar bom.') },
        desenho: (n) => ({ fundo: D.ceu(n >= 10 ? 'day' : 'gold') + D.morros(120, '#c9cf9a', '#aebf7c') + '<path d="M0 168 H320 V200 H0Z" fill="#dcc79a"/><path d="M0 168 H320" ' + K + '/>' + DG.map(([x, y], i) => '<path d="M' + x + ' 170 V' + (y - 9) + ' H' + (x + 17) + ' V170Z" fill="' + (i % 2 ? '#f1e3c0' : '#e6d3a6') + '" ' + F + '/>').join('') + '<path d="M262 170 V60 H292 V170Z" fill="#e6d3a6" ' + K + '/><path d="M256 60 V50 H298 V60Z" fill="#c9a66a" ' + K + '/><path d="M264 92 H290 M264 124 H290" stroke="#bfa470" stroke-width="1.500"/>' +
          DG.slice(n).map(([x, y]) => '<path d="M' + (x + .8) + ' 169 V' + (y - 8.2) + ' H' + (x + 16.2) + ' V169Z" fill="#2a2350" opacity=".48"/>').join('') +
          (n ? '<text x="200" y="52" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="34" fill="#a8323a" stroke="#fff" stroke-width="5" paint-order="stroke">' + n + '</text>' : '') + g(40, 196, 1, ISAIAS(1.35, 'cima')) + g(280, 197, 1, REI(1.05, n >= 10 ? 'cima' : 'segura', true)),
          alvos: [{ i: 0, nome: T('O sol'), area: [66, 14, 76, 76], svg: '<circle class="an-pulsa" cx="104" cy="52" r="32" fill="#ffd54a" opacity=".4"/>' + D.sol(104, 52, 20) }] }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: CIDADE('gold') + '<path d="M0 164 Q160 150 320 164 V200 H0Z" fill="#b9bd7c" ' + K + '/>' + g(120, 196, 1, D.P(0, 0, { c: '#5f8ab0', b: '#c9a46a', k: 1, h: 0, a: 'ora', s: 1.35 })) + g(200, 196, 1, REI(1.65, 'abertos', true)),
        sub: T('Para pensar'), pergunta: T('Você recebeu uma notícia que deu medo. O que dá para aprender com Ezequias?'),
        opcoes: [T('Contar a Deus e também a um adulto de confiança'), T('Guardar tudo só para mim'), T('Descontar a raiva nos outros')], certa: 0, ref: 'Filipenses 4:6-7',
        explica: T('Ezequias orou e também pediu ajuda a Isaías. Ninguém precisa carregar o medo sozinho.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Ezequias'), T('Abriu a carta diante de Deus'), T('Ele levou o problema para o Senhor.'), '2 Reis 19:14'],
        [T('Isaías'), T('Trouxe os recados de Deus'), T('O profeta animou o rei nos dias mais difíceis.'), '2 Reis 19:20'],
        [T('Os trabalhadores'), T('Cavaram o túnel na rocha'), T('Eles levaram a água para dentro da cidade.'), '2 Reis 20:20'],
        [T('Os levitas'), T('Limparam o templo'), T('Eles tiraram tudo o que estava sujo.'), '2 Crônicas 29:16']];
      erros += await Painel.ligar(el, { arte: R.templo() + g(48, 195, 1, REI(1.5, 'segura', false, CARTA(3, -25, .7))) + g(122, 195, 1, ISAIAS(1.5, 'aponta')) + g(196, 195, 1, D.P(0, 0, { c: '#8f6a3f', b: '#4a3018', k: 1, h: 0, d: true, a: 'cima', s: 1.4 })) + g(266, 195, 1, LEVITA(0, 1.45, 'segura', true)),
        sub: T('Cada um na história'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('ezequias'); Progresso.personagem('isaias'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CIDADE('gold') + D.raios(206, 60, '#fff', .3) + '<path d="M0 164 Q160 150 320 164 V200 H0Z" fill="#b9bd7c" ' + K + '/>' + g(66, 194, 1, GENTE(1, 1.3, 'cima')) + g(150, 197, 1, REI(1.8, 'cima')) + g(232, 196, 1, ISAIAS(1.65, 'abertos', true)),
        titulo: T('Um rei que confiou'), texto: T('Ezequias teve medo, ficou doente e recebeu ameaças. Em cada problema, ele orou. E Deus ouviu a oração e viu as lágrimas dele. Deus ouve você também!'),
        verso: T('Eu ouvi a sua oração e vi as suas lágrimas.'), ref: '2 Reis 20:5', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
