/* Elias e o fogo do céu (1 Reis 17–19; 2 Reis 2). Aventura em etapas:
   1. No tempo do rei Acabe, o povo seguia o falso deus Baal. Elias anuncia que não vai chover (1 Rs 16:30-33; 17:1).
   2. O ribeiro de Querite (motor arcade): os corvos trazem pão e carne de manhã e à tarde, e Elias bebe do ribeiro (17:3-6).
   3. Sarepta: a farinha da panela e o azeite da botija da viúva não acabam (17:12-16).
   4. O monte Carmelo (motor construir): o altar de doze pedras, a valeta, a lenha, o novilho e a água, três vezes;
      o fogo do Senhor cai e consome tudo, e o povo diz: "O Senhor é Deus!" (18:30-39).
   5. A chuva: o servo vai olhar o mar sete vezes, até ver uma nuvem pequena como a mão de um homem (18:42-45).
   6. O monte Horebe: o vento, o terremoto, o fogo e, depois, um murmúrio suave (19:11-12).
   7. O carro de fogo: Elias é levado ao céu num redemoinho, e Eliseu pega a capa dele (2 Rs 2:11-13).
   Época: Israel do reino do norte, por volta de 870 a.C.; Elias usava roupa de pelos e um cinto de couro (2 Rs 1:8). */
Jogos.registrar('elias', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const COR_E = '#7d5c3a';
  /* Elias: manto de pelos e cinto de couro (2 Reis 1:8) */
  const MANTO = '<path d="M-10 -38 Q0 -31 10 -38 L12 -27 L9 -29 L7 -24 L4 -28 L0 -23 L-4 -28 L-7 -24 L-9 -29 L-12 -27Z" fill="#a5835a" ' + F + '/><path d="M-7 -34 l1 3 M-2 -32 v3 M3 -32 v3 M7 -34 l-1 3" stroke="#6b4a2a" stroke-width="1.200"/><path d="M-6 -16 l-1 4 M-1 -17 v4 M4 -16 l1 4 M-9 -9 l-1 4 M-3 -8 v4 M3 -8 v4 M9 -9 l1 4" stroke="#4e3520" stroke-width="1.300"/>';
  const ELIAS = (s, a, f, mais) => R.veste(D.P(0, 0, { c: COR_E, b: '#3e2714', k: 1, h: '#5a4632', d: true, a: a || 'baixo', s, f }), MANTO + (a === 'ora' ? '<circle cx="-2" cy="-27" r="3.600" fill="#c98d62" ' + F + '/><circle cx="2" cy="-27" r="3.600" fill="#c98d62" ' + F + '/>' : '') + (mais || ''));
  const ELISEU = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#6c8fb3', b: '#a0703f', k: 1, h: 0, d: true, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#3f5f80', '#eadbb0') + (mais || ''));
  const POVO = (i, s, a, f) => { const m = i % 2; return R.veste(D.P(0, 0, { c: ['#a8854e', '#a8486a', '#5f8250', '#56788a', '#b5673a', '#7a6a9a'][i % 6], b: '#5a3a1c', m, v: m ? ['#efe0bc', '#f1ead6'][(i >> 1) % 2] : 0, u: !m && i % 4 === 0 ? '#e8dcc0' : 0, k: 1 + (i >> 1) % 2, h: i % 3, d: !m, a: a || 'baixo', s, f }), R.barra('#5a3a2a', '#eadbb0')); };
  const BAAL = (i, s, a) => R.veste(D.P(0, 0, { c: ['#b5402f', '#9a3a5a', '#c0622f'][i % 3], b: '#e3b23c', k: 1 + i % 2, h: i % 2, d: true, a: a || 'cima', s }), R.barra('#5a1f1a', '#f2cf5b'));
  const ACABE = (s, a, f) => R.veste(D.P(0, 0, { c: '#6f2f6a', b: '#e3b23c', k: 1, h: 1, d: true, r: 1, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#e3b23c', '#4a1f46') + R.xale('#efe0bc', '#a8322a'));
  const JEZABEL = (s, a, f) => R.veste(D.P(0, 0, { c: '#2f7a7a', b: '#f2cf5b', m: 1, k: 1, h: 1, a: a || 'baixo', s, f }), R.barra('#1f5252', '#f2cf5b') + '<path d="M-10 -52 Q0 -58 10 -52 L10 -57 L0 -63 L-10 -57Z" fill="#f2cf5b" ' + F + '/><path d="M-6.500 -36 Q0 -29 6.500 -36" stroke="#f2cf5b" stroke-width="2.600" fill="none"/>');
  const CORVO = (x, y, s, f) => g(x, y, f ? [-s, s] : s, '<g class="an-voa"><path d="M-22 5 L-34 2 L-32 9 L-36 13 L-20 11Z" fill="#23232c" ' + F + '/><path d="M-24 8 Q-12 -7 8 -5 Q14 -13 23 -9 L34 -4 L23 -1 Q18 11 0 13 Q-14 14 -24 8Z" fill="#2c2c38" ' + K + ' stroke-width="1.900"/><g class="an-asa"><path d="M-10 0 Q-12 -26 8 -34 Q10 -28 14 -27 Q12 -22 15 -19 Q11 -12 8 -2Z" fill="#3c3c4c" ' + K + ' stroke-width="1.900"/><path d="M-3 -6 Q-2 -18 8 -26 M3 -5 Q4 -13 11 -19" stroke="#6b6b82" stroke-width="1.500" fill="none"/></g><circle cx="21" cy="-5" r="1.600" fill="#fff"/><path d="M25 -4 L34 -4" stroke="#8a8a96" stroke-width="1.500"/></g>');
  const PAO = '<ellipse cx="0" cy="0" rx="13" ry="8" fill="#d9a45a" ' + K + ' stroke-width="1.900"/><path d="M-6 -4 q3 3 1 7 M0 -5 q3 4 1 8 M6 -4 q2 3 0 6" stroke="#a8743a" stroke-width="1.500" fill="none"/>';
  const CARNE = '<path d="M-13 -3 Q-9 -11 3 -9 Q14 -5 11 4 Q3 11 -7 7 Q-14 4 -13 -3Z" fill="#a8502f" ' + K + ' stroke-width="1.900"/><path d="M10 0 L20 -4 M20 -4 q4 -3 4 1 q3 2 -1 4 q-3 1 -3 -5" stroke="#22303c" stroke-width="1.500" fill="#f4ecd8"/><path d="M-6 -3 q6 -3 11 0 M-5 2 q4 -2 9 0" stroke="#e0a070" stroke-width="1.800" fill="none"/>';
  /* o ribeiro de Querite, num vale estreito e seco a leste do Jordão */
  const QUERITE = '<rect width="320" height="200" fill="url(#g-desert)"/>' + E.montanhas(112, '#cf9f74') + '<path d="M0 60 L38 78 L56 112 L88 132 V200 H0Z" fill="#c08f62" ' + K + '/><path d="M320 52 L286 76 L268 112 L236 134 V200 H320Z" fill="#b58457" ' + K + '/><path d="M0 92 L34 104 M0 124 L56 134 M320 88 L290 102 M320 122 L262 134" stroke="#8f6540" stroke-width="1.800"/><path d="M0 140 Q160 122 320 140 V200 H0Z" fill="#e3c388" ' + K + '/><path d="M150 131 Q176 148 130 162 T190 200 H262 Q150 172 200 156 T172 130Z" fill="#4a9fd0" ' + F + '/><g class="jg-onda"><path d="M150 164 q8 -3 16 0 M196 186 q8 -3 16 0 M166 146 q6 -2 12 0" stroke="#e2f3fc" stroke-width="1.600" fill="none"/></g>' + D.arbusto(108, 156, .7, '#7a9150') + D.arbusto(232, 162, .8, '#8a9a52') + D.palmeira(280, 152, .8);
  /* o monte Carmelo: a crista verde que avança sobre o mar */
  const CARMELO = (ceu) => D.ceu(ceu || 'day') + (ceu ? '' : D.nuvem(230, 24, .5)) + D.mar(112, '#3a8ac0') + '<path d="M-6 150 V66 Q34 44 84 56 Q140 70 172 104 Q196 118 236 124 V150Z" fill="#7f9a58" ' + K + '/><path d="M16 84 q8 -10 16 0 M52 74 q8 -10 16 0 M92 86 q8 -10 16 0 M36 104 q8 -10 16 0 M124 108 q8 -10 16 0 M76 110 q8 -10 16 0" fill="#64824a" stroke="#4a6636" stroke-width="1.600"/><path d="M0 134 Q160 120 320 134 V200 H0Z" fill="#cdbb82" ' + K + '/><path d="M24 156 q12 -3 24 0 M262 168 q12 -3 24 0 M60 188 q12 -3 24 0 M232 150 q10 -3 20 0" stroke="#ab9760" stroke-width="2" fill="none"/>';
  /* o altar, peça por peça (1 Reis 18:31-35): doze pedras brutas */
  const PEDRAS12 = [[118, 168, 15, 10], [146, 169, 15, 10], [175, 169, 15, 10], [203, 168, 14, 10], [126, 153, 14, 9.5], [152, 153, 14, 9.5], [178, 153, 14, 9.5], [200, 154, 11, 9], [134, 139, 13, 8.5], [158, 138, 14, 9], [182, 139, 13, 8.5], [160, 128, 26, 6]].map(([x, y, a, b], i) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + ['#b8ad97', '#a39882', '#c7bda8'][i % 3] + '" ' + K + ' stroke-width="1.900"/><path d="M' + (x - a * .5) + ' ' + (y - b * .4) + ' q' + a * .4 + ' ' + (-b * .3) + ' ' + a * .8 + ' 0" stroke="#fff" stroke-width="1.500" opacity=".5" fill="none"/>').join('');
  const VALA = 'M92 176 Q160 200 228 176';
  const CANTARO = (x, y, s) => g(x, y, s, '<path d="M-7 -30 H7 V-25 Q17 -18 14 -6 Q11 2 5 2 H-5 Q-11 2 -14 -6 Q-17 -18 -7 -25Z" fill="#c9774a" ' + K + ' stroke-width="1.900"/><ellipse cy="-30" rx="7" ry="2.200" fill="#6fb8e8" ' + F + '/><path d="M-13 -13 Q0 -8 13 -13" stroke="#8a4526" stroke-width="1.700" fill="none"/>');
  const PECAS = [
    { id: 'pedras', nome: 'As doze pedras do altar', x: 160, y: 154, r: 30, svg: PEDRAS12 },
    { id: 'valeta', nome: 'A valeta em volta do altar', x: 104, y: 182, r: 16, svg: '<path d="' + VALA + '" stroke="#22303c" stroke-width="13" fill="none" stroke-linecap="round"/><path d="' + VALA + '" stroke="#7a6242" stroke-width="8.500" fill="none" stroke-linecap="round"/><path d="' + VALA + '" stroke="#5a4630" stroke-width="3" fill="none" stroke-linecap="round"/>' },
    { id: 'lenha', nome: 'A lenha arrumada', x: 160, y: 118, r: 18, svg: '<path d="M130 122 H190 M136 116 H186 M142 110 L180 118 M178 109 L140 119" stroke="#22303c" stroke-width="8" stroke-linecap="round"/><path d="M130 122 H190 M136 116 H186 M142 110 L180 118 M178 109 L140 119" stroke="#9a6638" stroke-width="4.800" stroke-linecap="round"/><path d="M134 121 H160 M142 115 H170" stroke="#d09a60" stroke-width="1.400"/>' },
    { id: 'novilho', nome: 'O novilho em pedaços sobre a lenha', x: 160, y: 101, r: 15, svg: '<path d="M138 108 Q138 95 152 96 Q160 88 170 95 Q183 96 182 108Z" fill="#b0563c" ' + K + ' stroke-width="1.900"/><path d="M148 102 q5 -4 10 0 M164 100 q5 -3 10 1" stroke="#ecc0a0" stroke-width="2" fill="none"/>' },
    { id: 'agua', nome: 'Doze cântaros de água, em três vezes', x: 272, y: 172, r: 24, svg: [[250, 178], [274, 176], [298, 179], [262, 194], [286, 195]].map(([x, y]) => CANTARO(x, y, .82)).join('') +
      '<path d="' + VALA + '" stroke="#5fb4e6" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M112 183 q8 3 16 4 M176 189 q12 -1 22 -5" stroke="#e2f3fc" stroke-width="1.800" fill="none"/><path d="M136 132 q-3 6 0 12 M186 134 q3 6 0 12 M160 134 v11" stroke="#6fb8e8" stroke-width="3" fill="none" stroke-linecap="round"/>' }
  ];
  const ALTAR = (n) => [PECAS[1], PECAS[0], PECAS[2], PECAS[3]].slice(0, n || 4).map((p) => p.svg).join('');
  /* a caverna do Horebe, vista de fora */
  const HOREBE = (ceu) => D.ceu(ceu) + (ceu === 'night' ? D.estrelas(30, 6, 90) + D.lua(280, 32) : '') + E.montanhas(120, ceu === 'night' ? '#4a4660' : ceu === 'storm' ? '#5a5660' : '#c79c88') + '<path d="M0 138 H320 V200 H0Z" fill="' + (ceu === 'night' ? '#3f3a4a' : ceu === 'storm' ? '#5f5a58' : '#c9a37c') + '"/>' + '<path d="M20 200 L54 120 L92 92 L128 44 L160 30 L196 52 L226 98 L270 128 L304 200Z" fill="' + (ceu === 'night' ? '#6a584c' : ceu === 'storm' ? '#7a6a5e' : '#b98d6c') + '" ' + K + '/><path d="M160 30 L196 52 L226 98 L270 128 L304 200 H236 L206 130 L184 84Z" opacity=".16"/><path d="M70 120 L98 132 L88 154 M118 66 L132 88 M56 160 L78 172 M240 140 L228 164 M200 72 L190 92" stroke="#22303c" stroke-width="1.700" fill="none" opacity=".55"/><path d="M108 200 Q104 128 158 122 Q212 128 210 200Z" fill="#2a2026" ' + K + '/><path d="M122 200 Q120 142 158 136 Q196 142 196 200Z" fill="#1c151b"/><path d="M0 192 Q160 184 320 192 V200 H0Z" fill="' + (ceu === 'dawn' ? '#d9bd86' : '#7a6852') + '" ' + F + '/>';
  let atual = null;

  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.nuvem(120, 26, .6) + D.morros(104, '#cbd39a', '#aebf74') + R.muro(-4, 150, 92, 78, '#efe3c6', true) + R.muro(236, 150, 92, 78, '#efe3c6', true) + '<path d="M20 150 V112 a14 14 0 0 1 28 0 V150Z" fill="#5a3c22" ' + K + '/>' + D.chao(150, '#c9ac74') + '<path d="M0 166 H320 M0 184 H320 M60 150 L46 200 M130 150 L124 200 M200 150 L206 200 M270 150 L284 200" stroke="#a88a54" stroke-width="1.400"/>' + g(60, 196, 1, JEZABEL(1.45)) + g(116, 197, 1, ACABE(1.55, 'segura')) + g(224, 197, 1, ELIAS(1.65, 'aponta', true)),
        titulo: T('Elias e o fogo do céu'), fala: T('O rei Acabe e a rainha Jezabel levaram o povo de Israel a adorar o falso deus Baal. Então o profeta Elias disse a Acabe: pela vida do Senhor, nos próximos anos não vai cair orvalho nem chuva, a não ser pela minha palavra.'), ref: '1 Reis 17:1', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: QUERITE + CORVO(76, 46, .9) + CORVO(238, 62, .8, true) + g(100, 197, 1, ELIAS(1.6, 'cima')),
        titulo: T('O ribeiro de Querite'), quem: T('Deus'), fala: T('Esconda-se junto ao ribeiro de Querite. Você vai beber do ribeiro, e eu ordenei aos corvos que lhe tragam comida.'), ref: '1 Reis 17:3-4', botao: T('Ir para o ribeiro') });
      if (!c.vivo()) return;
      await corvos();
      if (!c.vivo()) return;
      /* Sarepta */
      const opsS = [T('Não acabaram até Deus mandar chuva de novo'), T('Acabaram no outro dia'), T('Deram só para uma refeição')];
      erros += await Painel.escolha(el, { arte: D.ceu('day') + D.sol(40, 34, 13) + D.morros(108, '#d9c98f', '#c2b06c') + D.chao(146, '#cdb276') + E.casa(214, 156, 96, 66, '#e6cd9c', '#a8483a') + g(66, 197, 1, ELIAS(1.6, 'aponta')) + g(134, 197, 1, POVO(1, 1.5, 'segura')) + g(178, 196, 1, R.veste(D.P(0, 0, { c: '#5a8ab0', b: '#c9a46a', k: 1, h: 0, a: 'baixo', s: .95 }), R.barra('#34607f', '#f4e6bf'))) + E.jarro(222, 192, 1.05) + g(258, 192, 1, '<path d="M-16 -18 Q-20 0 0 1 Q20 0 16 -18Z" fill="#a8623a" ' + K + '/><ellipse cy="-18" rx="17" ry="5" fill="#f6ecd2" ' + K + '/><path d="M-10 -19 Q0 -28 10 -19Z" fill="#fffaf0" ' + F + '/>'),
        sub: T('Sarepta'), pergunta: T('O ribeiro secou, e Deus mandou Elias para a casa de uma viúva em Sarepta. Ela só tinha um punhado de farinha e um pouco de azeite. O que aconteceu com a farinha e o azeite?'),
        opcoes: opsS, certa: 0, ref: '1 Reis 17:14-16', explica: T('Elias disse: a farinha da panela não vai acabar, e o azeite da botija não vai faltar, até o dia em que o Senhor mandar chuva. E foi assim: ela, a família e Elias comeram por muitos dias.') });
      if (!c.vivo()) return;
      /* o monte Carmelo */
      await Painel.conversa(el, { arte: CARMELO() + [0, 1, 2, 3, 4, 5, 6].map((i) => g(20 + i * 25, 168 + i % 2 * 5, 1, POVO(i, .95))).join('') + [0, 1, 2, 3].map((i) => g(30 + i * 44, 196, 1, POVO(i + 3, 1.2))).join('') + g(254, 197, 1, ELIAS(1.7, 'abertos', true)),
        titulo: T('O desafio no monte Carmelo'), quem: T('Elias'), fala: T('Até quando vocês vão ficar indecisos? Se o Senhor é Deus, sigam-no; se Baal é deus, sigam-no. O deus que responder com fogo, esse é o Deus verdadeiro.'), ref: '1 Reis 18:21, 24', botao: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CARMELO('dusk') + R.altar(214, 172, 1.5) + [0, 1, 2, 3].map((i) => g(34 + i * 40, 184 + i % 2 * 10, 1, BAAL(i, 1.3, i % 2 ? 'cima' : 'abertos'))).join('') + g(286, 190, 1, BAAL(1, 1.25, 'cima')),
        titulo: T('Os profetas de Baal'), fala: T('Os profetas de Baal clamaram desde a manhã até o meio-dia: "Baal, responda-nos!" Mas não houve voz nem resposta.'), ref: '1 Reis 18:26', botao: T('Agora é a vez de Elias') });
      if (!c.vivo()) return;
      await altar();
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: CARMELO('dusk') + '<g class="an-pulsa"><path d="M146 0 L112 126 H208 L176 0Z" fill="#ffb347" opacity=".45"/><path d="M154 0 L134 122 H186 L168 0Z" fill="#fff0b0" opacity=".75"/></g>' + D.raios(160, 90, '#ffd54a', .22) + ALTAR() + D.fogo(160, 118, 2) + D.fogo(132, 130, 1) + D.fogo(188, 130, 1) + D.fogo(160, 160, .8) + g(48, 197, 1, ELIAS(1.6, 'cima')) + E.curvado(248, 172, .85, '#a8486a', '#efe0bc', true) + E.curvado(290, 180, .9, '#5f8250', '#e8dcc0', true) + E.curvado(258, 196, 1, '#a8854e', 0, true),
        titulo: T('O fogo do Senhor caiu'), quem: T('Elias'), fala: T('Responde-me, Senhor, para que este povo saiba que tu és Deus! Então o fogo do Senhor caiu e queimou o sacrifício, a lenha, as pedras e a terra, e secou a água da valeta. O povo se prostrou e disse: "O Senhor é Deus! O Senhor é Deus!"'), ref: '1 Reis 18:37-39', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (nv > 0) {
        const opsP = [T('Uma para cada tribo dos filhos de Jacó'), T('Porque era o número de profetas'), T('Porque foram doze anos sem chuva')];
        erros += await Painel.escolha(el, { arte: CARMELO() + PEDRAS12 + g(52, 197, 1, ELIAS(1.6, 'aponta')), sub: T('O altar'), pergunta: T('Por que Elias usou doze pedras para fazer o altar?'),
          opcoes: opsP, certa: 0, ref: '1 Reis 18:31', explica: T('Elias pegou doze pedras, uma para cada tribo dos filhos de Jacó. Era um sinal de que todo o povo pertencia ao Senhor.') });
        if (!c.vivo()) return;
      }
      await chuva();
      if (!c.vivo()) return;
      /* o monte Horebe */
      await Painel.conversa(el, { arte: HOREBE('night') + g(160, 197, 1, ELIAS(1.25, 'baixo')),
        titulo: T('No monte Horebe'), fala: T('A rainha Jezabel ameaçou Elias, e ele fugiu com medo para o deserto, até o monte Horebe. Lá, numa caverna, Deus mandou que ele saísse e ficasse no monte, porque o Senhor ia passar.'), ref: '1 Reis 19:2-3, 8-11', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: HOREBE('storm') + D.nuvemEscura(50, 34, 1) + D.nuvemEscura(214, 24, .9) + '<path d="M6 78 q40 -14 74 0 M20 96 q30 -10 60 0 M232 82 q36 -14 78 0 M250 102 q30 -10 56 0" stroke="#e8eef2" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".7"/>' + g(160, 197, 1, ELIAS(1.25, 'ora')),
        sub: T('O Senhor passou'), titulo: T('Ponha na ordem o que passou diante de Elias'), texto: T('Toque nas partes na ordem certa.'),
        partes: [T('Um vento forte que partia as pedras,'), T('depois um terremoto,'), T('depois um fogo'), T('e, por fim, um murmúrio suave.')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: HOREBE('dawn') + g(160, 197, 1, ELIAS(1.25, 'baixo', false, '<path d="M-11 -46 Q-13 -60 0 -60 Q13 -60 11 -46 L13 -32 Q0 -26 -13 -32Z" fill="#a5835a" ' + K + '/><path d="M-6 -47 q3 2 5 0 M1 -47 q3 2 5 0" stroke="#22303c" stroke-width="1.500" fill="none"/><path d="M-9 -44 Q0 -38 9 -44 L11 -33 Q0 -28 -11 -33Z" fill="#8f6e48" ' + F + '/>')),
        titulo: T('Um murmúrio suave'), fala: T('O Senhor não estava no vento, nem no terremoto, nem no fogo. Quando veio o murmúrio suave, Elias cobriu o rosto com a capa e ouviu Deus falar. Deus mostrou que ele não estava sozinho e deu a ele um companheiro: Eliseu.'), ref: '1 Reis 19:11-13, 18-19', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* o carro de fogo */
      await Painel.conversa(el, { arte: D.ceu('sunset') + D.nuvem(20, 40, .7) + D.morros(132, '#d9a583', '#b8926a') + '<path d="M0 150 Q160 132 320 150 V170 Q160 154 0 168Z" fill="#4a9fd0" ' + K + '/><path d="M0 166 Q160 152 320 170 V200 H0Z" fill="#cdb074" ' + K + '/>' + carro(196, 78) + g(58, 197, 1, ELISEU(1.6, 'cima')) + g(118, 192, 1, '<path d="M-24 4 Q-28 -8 -12 -10 Q4 -16 18 -8 Q30 -6 24 4 Q4 8 -24 4Z" fill="#a5835a" ' + K + '/><path d="M-14 -6 l2 6 M-2 -9 l1 7 M10 -8 l1 7" stroke="#6b4a2a" stroke-width="1.500"/>'),
        titulo: T('O carro de fogo'), fala: T('Elias e Eliseu atravessaram o rio Jordão. Enquanto andavam e conversavam, apareceu um carro de fogo com cavalos de fogo e separou os dois. E Elias subiu ao céu num redemoinho. Eliseu pegou a capa que tinha caído de Elias e continuou a obra de Deus.'), ref: '2 Reis 2:11-13', botao: T('Continuar') });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('elias'); Progresso.lugar('Monte Carmelo'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: CARMELO('sunset') + ALTAR() + D.fogo(160, 118, 1.7) + g(256, 197, 1, ELIAS(1.7, 'cima')) + g(56, 197, 1, POVO(1, 1.35, 'cima')) + g(20, 192, 1, POVO(2, 1.2, 'cima')),
        titulo: T('O Senhor é Deus!'), texto: T('Elias confiou em Deus diante do rei, no monte Carmelo e também quando teve medo. Deus cuidou dele com os corvos e com a viúva, respondeu com fogo e falou com ele num murmúrio suave.'),
        verso: T('O Senhor é Deus! O Senhor é Deus!'), ref: '1 Reis 18:39', deNovo: () => iniciar(el, c) });
    })();

    /* o carro e os cavalos de fogo, subindo num redemoinho */
    function carro(x, y) {
      const cavalo = (a, b, cor) => g(a, b, 1, '<path d="M-28 -4 Q-46 -14 -52 4 Q-44 0 -28 6Z" fill="#ffd54a" ' + F + '/><path d="M-22 8 L-34 26 L-42 22 M-12 10 L-18 30 L-26 32 M14 8 L30 22 L40 16 M20 4 L38 10 L44 2" stroke="#22303c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22 8 L-34 26 L-42 22 M-12 10 L-18 30 L-26 32 M14 8 L30 22 L40 16 M20 4 L38 10 L44 2" stroke="' + cor + '" stroke-width="3.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M-30 0 Q-28 -14 -6 -12 Q10 -12 18 -24 L26 -38 L30 -46 L34 -39 L48 -30 Q50 -23 43 -23 L35 -26 Q34 -8 22 6 Q0 18 -26 10Z" fill="' + cor + '" ' + K + '/><path d="M27 -42 Q12 -46 8 -34 Q16 -34 12 -24 Q18 -24 15 -14 Q22 -18 25 -28Z" fill="#ffe08a" ' + F + '/><circle cx="35" cy="-34" r="1.700" fill="#22303c"/><path d="M42 -26 L26 -14 L-28 -6" stroke="#7a2f1a" stroke-width="1.800" fill="none"/>');
      return g(x, y, 1, '<g class="an-voa"><path d="M-150 96 Q-60 92 -76 50 Q-96 14 -30 -34" stroke="#fff3b0" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round"/><path d="M-120 100 Q-46 84 -58 48 Q-72 20 -20 -20" stroke="#ffd27a" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/><g transform="rotate(-10)">' +
        D.fogo(-52, 26, .9) + D.fogo(-26, 34, .8) + cavalo(74, -2, '#ff9a3a') + cavalo(62, 10, '#ffb347') + g(-22, 14, 1, ELIAS(.95, 'cima')) +
        '<path d="M-52 12 Q-54 -14 -44 -16 Q-38 2 -4 0 L2 -12 L8 14 Q6 24 -8 24 H-40 Q-50 24 -52 12Z" fill="#ff7a2a" ' + K + '/><path d="M-46 8 Q-24 14 2 6" stroke="#ffe08a" stroke-width="3" fill="none"/><circle cx="-24" cy="26" r="15" fill="none" stroke="#22303c" stroke-width="7"/><circle cx="-24" cy="26" r="15" fill="none" stroke="#ffd54a" stroke-width="3.600"/><path d="M-39 26 H-9 M-24 11 V41 M-34 16 L-14 36 M-14 16 L-34 36" stroke="#ffd54a" stroke-width="2.200"/><circle cx="-24" cy="26" r="3.600" fill="#ff7a2a" ' + F + '/>' + D.fogo(-48, -14, .4) + D.fogo(10, 44, .5) + '</g></g>');
    }

    /* ---------- os corvos trazem pão e carne ---------- */
    function corvos() {
      return new Promise((pronto) => {
        const META = [6, 10, 14][nv];
        el.innerHTML = '<p class="jg-sub">' + esc(T('Pegue o pão e a carne que os corvos trazem de manhã e à tarde.')) + ' ' + c.biblia('1 Reis 17:6') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        let vez = 0;
        atual = Arcade.criar(caixa, {
          rotulo: T('O ribeiro de Querite'),
          fundo: QUERITE,
          jogador: { svg: g(160, 197, 1, ELIAS(.95, 'cima')), y: 152, larg: 34, alt: 30 },
          tempo: nv === 0 ? 0 : 50, vidas: 0,
          acabou: (e) => e.pegos >= META,
          dica: T('Mova Elias para os lados (setas, A e D, toque ou botões).'),
          intervalo: (t) => Math.max(.7, 1.3 - t / 80),
          nasce: () => {
            vez++;
            const x = 30 + Math.random() * 260;
            return { svg: (vez % 2 ? PAO : CARNE) + CORVO(0, -20, .62, Math.random() < .5), x, y: -20, vy: 40 + Math.random() * 25 + nv * 8, r: 12, pontos: 1 };
          },
          aoFim: () => setTimeout(pronto, 300)
        });
      });
    }

    /* ---------- o altar no monte Carmelo ---------- */
    function altar() {
      return new Promise((pronto) => {
        el.innerHTML = '<p class="jg-sub">' + esc(T('Elias consertou o altar do Senhor. Monte o altar na ordem em que ele fez.')) + ' ' + c.biblia('1 Reis 18:31-35') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        atual = Construir.criar(caixa, {
          titulo: T('O altar do Senhor'), emOrdem: true, pecas: PECAS.map((p) => Object.assign({}, p, { nome: T(p.nome) })),
          cena: CARMELO('dusk'),
          pedido: (i) => T('Agora: {p}', { p: T(PECAS[i].nome) }),
          aoFim: (e) => { erros += Math.min(3, e.erros); setTimeout(pronto, 500); }
        });
      });
    }

    /* ---------- o servo olha o mar sete vezes ---------- */
    function chuva() {
      return new Promise((pronto) => {
        let vezes = 0;
        const cena = (n) => CARMELO() + (n >= 7 ? '<g class="an-pulsa"><circle cx="276" cy="92" r="24" fill="#fff" opacity=".25"/></g>' + D.nuvem(264, 96, .42) : '') + E.curvado(92, 190, 1.45, COR_E, '#a5835a') + g(n >= 7 ? 226 : n % 2 ? 258 : 206, 196, 1, R.veste(D.P(0, 0, { c: '#4f7a8a', b: '#c9a46a', k: 2, h: 0, s: 1.35, a: n % 2 ? 'aponta' : 'baixo', f: !(n % 2) }), R.barra('#2f5260', '#e8dcc0')));
        const desenhar = () => {
          const fim = vezes >= 7;
          el.innerHTML = '<div class="painel-jogo jg-conversa"><div class="jg-arte">' + D.cena(cena(vezes), esc(T('O servo olha para o mar'))) + '</div><div class="corpo">' +
            '<p class="jg-sub">' + esc(T('A chuva')) + '</p><h3>' + esc(T(fim ? 'Uma nuvem pequena!' : 'Elias orou no alto do monte')) + '</h3>' +
            '<p class="jg-fala">' + esc(fim ? T('Na sétima vez, o servo disse: "Vem subindo do mar uma nuvem pequena, como a mão de um homem." Logo o céu escureceu com nuvens e vento, e caiu uma grande chuva.') :
              vezes === 0 ? T('Elias se curvou até o chão e disse ao servo: "Vá e olhe para o lado do mar."') : T('O servo voltou e disse: "Não há nada." Elias mandou de novo. Já foram {n} vezes.', { n: vezes })) + '</p>' +
            '<p class="jg-ref">' + c.biblia(fim ? '1 Reis 18:44-45' : '1 Reis 18:42-43') + '</p>' +
            '<div class="btns"><button class="btn sol" type="button" data-ok>' + esc(T(fim ? 'Continuar' : 'Mandar o servo olhar o mar')) + '</button></div></div></div>';
          const b = el.querySelector('[data-ok]'); b.focus({ preventScroll: true });
          b.onclick = () => { if (!c.vivo()) return; if (fim) { pronto(0); return; } vezes++; c.som(vezes >= 7 ? 'acerto' : 'toque'); desenhar(); };
        };
        desenhar();
      });
    }
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
