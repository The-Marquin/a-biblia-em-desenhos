/* O rei Josafá e o coral (2 Crônicas 20:1-30), sem violência: a batalha não aparece. Aventura em etapas:
   1. A notícia (20:1-3). 2. Todo o povo em Jerusalém (20:4), com Painel.tocar. 3. A oração (20:5-12), com Painel.montar.
   4. A resposta por Jaaziel (20:13-17). 5. Adoração (20:18-19). 6. Quem vai na frente? (20:20-21).
   7. O coral (20:21), com Painel.tocar. 8. Deus venceu (20:22-24). 9. O vale da Bênção (20:25-26). 10. A volta (20:27-30).
   11. Para pensar (Salmos 56:3). 12. Quem foi quem, com Painel.ligar.
   Época: por volta de 850 a.C., no reino de Judá. O templo é o de Salomão. Os levitas usavam linho fino e tocavam lira,
   harpa e trombeta. O caminho para o deserto de Tecoa desce para o mar Morto. */
Jogos.registrar('josafa', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const O_REI = { c: '#5a4a9a', b: '#e3b23c', k: 1, h: 0, d: true, r: 1 };
  const REI = (s, a, f, mais) => R.veste(D.P(0, 0, Object.assign({}, O_REI, { a: a || 'baixo', s, f })), R.LISTRAS + R.barra('#2f2560', '#f2cf5b') + R.xale('#f4e6bf', '#8a2f3a') + (mais || ''));
  const LEVITA = (i, s, a, f, mais) => R.veste(D.P(0, 0, { c: '#f7f3e8', b: ['#3a6aa0', '#8a3f7a', '#3f8a6a', '#b5673a', '#3a6aa0'][i % 5], k: 1 + i % 2, h: i % 2, d: true, u: '#fbf8ef', a: a || 'baixo', s, f }), R.barra(['#3a6aa0', '#8a3f7a', '#3f8a6a', '#b5673a', '#3a6aa0'][i % 5], '#f2cf5b') + (mais || ''));
  const GENTE = (i, s, a, f) => { const m = i % 2; return D.P(0, 0, { c: ['#a8683a', '#4f7a9a', '#6b8a5a', '#b5533c', '#7f6bb0', '#c9a24a'][i % 6], b: '#5a3a1c', m, v: m ? ['#e9d8b4', '#f1ead6'][(i >> 1) % 2] : 0, u: !m && i % 4 === 0 ? '#efe3c8' : 0, k: 1 + (i >> 1) % 2, h: i % 3, d: !m, a: a || 'baixo', s, f }); };
  /* instrumentos nas mãos: lira de dez cordas, harpa e trombeta de prata */
  const MAOS = (a, b, x, y) => '<circle cx="' + a + '" cy="' + b + '" r="3.400" fill="#c68a5c" ' + F + '/><circle cx="' + x + '" cy="' + y + '" r="3.400" fill="#c68a5c" ' + F + '/>';
  const LIRA = '<path d="M-8 -14 Q-12 -28 -9 -36 M8 -14 Q14 -28 11 -38 M-11 -36 L13 -39" stroke="#22303c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-8 -14 Q-12 -28 -9 -36 M8 -14 Q14 -28 11 -38 M-11 -36 L13 -39" stroke="#a8703c" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M-9 -16 H9 V-9 Q0 -5 -9 -9Z" fill="#c98f4e" ' + F + '/><path d="M-5 -15 L-5 -36 M-1.500 -15 L-1 -37 M2 -15 L3 -37 M5.500 -15 L7 -38" stroke="#f4ecd8" stroke-width="1.100"/>' + MAOS(-9, -24, 10, -23);
  const HARPA = '<path d="M-9 -8 Q-15 -26 -8 -40 Q4 -40 14 -30 L-6 -8Z" fill="#fff" fill-opacity=".25" stroke="#22303c" stroke-width="5" stroke-linejoin="round"/><path d="M-9 -8 Q-15 -26 -8 -40 Q4 -40 14 -30 L-6 -8Z" fill="none" stroke="#c98f4e" stroke-width="2.600" stroke-linejoin="round"/><path d="M-8 -34 L6 -21 M-10 -28 L2 -17 M-10 -21 L-2 -13 M-4 -38 L10 -26" stroke="#7a5a3a" stroke-width="1"/>' + MAOS(-9, -20, 6, -22);
  const TROMBETA = '<path d="M4 -42 L30 -52 L36 -58 L38 -46 L31 -47.500 L5 -39Z" fill="#dfe5ea" ' + F + '/><circle cx="19" cy="-45" r="3.400" fill="#c68a5c" ' + F + '/>';
  const NOTA = (x, y, s, cor) => g(x, y, s, '<g class="an-sobe"><path d="M-3 0 V-17 L9 -20 V-4" stroke="#22303c" stroke-width="2.600" fill="none"/><ellipse cx="-6" cy="0" rx="4.600" ry="3.400" fill="' + cor + '" ' + F + '/><ellipse cx="6" cy="-4" rx="4.600" ry="3.400" fill="' + cor + '" ' + F + '/></g>');
  /* o templo de Salomão: alto, de pedra clara, com as colunas de bronze Jaquim e Boaz e o pátio */
  const COLUNA = (x) => '<path d="M' + (x - 5) + ' 118 V56 H' + (x + 5) + ' V118Z" fill="#b5793a" ' + F + '/><path d="M' + (x - 8) + ' 56 q0 -11 8 -12 q8 1 8 12Z" fill="#d99a4e" ' + F + '/><path d="M' + (x - 7) + ' 51 h14" stroke="#7a4a24" stroke-width="1.300"/>';
  const TEMPLO = (ceu) => D.ceu(ceu || 'day') + '<path d="M-4 126 V92 H324 V126Z" fill="#e0cb9a" ' + K + '/><path d="M0 103 H320 M0 114 H320 M22 92 V103 M62 92 V103 M44 103 V114 M84 103 V114 M20 114 V126 M66 114 V126 M250 92 V103 M292 92 V103 M236 103 V114 M272 103 V114 M252 114 V126 M296 114 V126" stroke="#bfa470" stroke-width="1.300"/>' +
    '<path d="M104 122 V34 H216 V122Z" fill="#f3e6c8" ' + K + '/><path d="M98 34 v-10 H222 v10Z" fill="#e8b23a" ' + K + '/><path d="M104 52 H128 M192 52 H216 M104 70 H126 M194 70 H216 M104 88 H126 M194 88 H216 M104 104 H126 M194 104 H216" stroke="#d3c096" stroke-width="1.400"/><path d="M142 122 V54 H178 V122Z" fill="#c9962e" ' + K + '/><path d="M160 54 V122 M146 62 h10 v22 h-10Z M164 62 h10 v22 h-10Z M146 90 h10 v26 h-10Z M164 90 h10 v26 h-10Z" fill="none" stroke="#8a5f1a" stroke-width="1.600"/>' + COLUNA(130) + COLUNA(190) +
    '<path d="M0 126 H320 V200 H0Z" fill="#dcc79a"/><path d="M0 126 H320" ' + K + '/><path d="M94 128 v-6 H226 v6Z M86 135 v-7 H234 v7Z" fill="#efe0bc" ' + K + '/><path d="M0 150 H320 M0 170 H320 M56 126 L36 150 M264 126 L284 150 M70 150 L52 170 M160 150 V170 M250 150 L268 170" stroke="#c0a872" stroke-width="1.400"/>';
  const VALE = (ceu) => D.ceu(ceu || 'dawn') + E.montanhas(104, '#c79c88') + '<path d="M0 104 Q160 96 320 106 V122 H0Z" fill="#6aa6cc"/><path d="M0 118 Q80 100 170 116 T320 112 V200 H0Z" fill="#d9bd86" ' + K + '/><path d="M0 144 Q100 128 200 140 T320 136 V200 H0Z" fill="#e3ca92" ' + K + '/><path d="M20 160 q24 -5 48 0 M236 156 q24 -5 48 0 M130 186 q24 -5 48 0" stroke="#c9a768" stroke-width="2" fill="none"/>';
  const VILA = (x, y) => g(x, y, 1, '<path d="M2 0 V-17 H13 V0Z" fill="#d9bd88" ' + F + '/><path d="M-12 0 V-12 H4 V0Z" fill="#f1dcae" ' + F + '/><path d="M-7 0 V-7 H-2 V0Z" fill="#5a3a24"/><path d="M6 -13 h4 v4 h-4Z" fill="#5a3a24"/>');
  const CIDADE = [['Hebrom', 118, 128], ['Belém', 150, 84], ['Berseba', 78, 172], ['Laquis', 66, 112], ['Tecoa', 196, 112]];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: '<rect width="320" height="200" fill="#e6d3a6"/>' + R.muro(0, 150, 320, 150, '#e6d3a6') + '<path d="M196 118 V58 Q222 34 248 58 V118Z" fill="#aee0f5" ' + K + '/><path d="M198 104 Q222 92 246 102 V117 H198Z" fill="#d3c186"/><path d="M188 122 h68 v-6 h-68Z" fill="#c9a66a" ' + F + '/><rect y="150" width="320" height="50" fill="#b98f5a"/><path d="M0 150 H320" ' + K + '/><path d="M28 188 H150 L138 164 H40Z" fill="#8a2f3a" ' + K + '/><path d="M38 181 H140 M44 171 H134" stroke="#f2cf5b" stroke-width="2"/>' + E.trono(90, 176) + g(90, 172, 1, REI(1.55, 'abertos')) + g(210, 196, 1, D.P(0, 0, { c: '#8f8a5a', b: '#5a3a1c', k: 2, h: 0, g: '#a8703c', a: 'aponta', s: 1.5, f: 1 })) + g(272, 195, 1, LEVITA(1, 1.4, 'segura', true)),
        titulo: T('O rei Josafá e o coral'), fala: T('Josafá era rei de Judá e amava a Deus. Um dia chegou um mensageiro assustado: "Três povos se juntaram, e um exército enorme vem contra nós!" O rei ficou com medo. Então fez o que era mais importante: buscou a ajuda do Senhor.'), ref: '2 Crônicas 20:1-3', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      const NC = [3, 4, 5][nv];
      const rot = (x, y, t, n) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="' + (n || 11) + '" fill="#4a3018" stroke="#f6e9c4" stroke-width="3" paint-order="stroke">' + BD.esc(t) + '</text>';
      await Painel.tocar(el, { sub: T('Todo o povo reunido'), ref: '2 Crônicas 20:4', titulo: T('Chame as cidades de Judá'), total: NC,
        texto: T('O rei pediu que todos orassem e jejuassem. Toque em cada cidade para chamar as famílias a Jerusalém.'),
        fim: { titulo: T('Todos vieram!'), texto: T('Homens, mulheres e crianças chegaram de todas as cidades para orar juntos.') },
        desenho: (n, feitos) => ({
          fundo: '<rect width="320" height="200" fill="#ecd9a8"/><path d="M0 0 H44 Q30 60 22 110 Q14 160 0 178Z" fill="#7fb9dc" ' + K + '/><path d="M262 58 Q276 52 280 70 Q286 104 278 140 Q272 160 262 146 Q254 100 262 58Z" fill="#7fb9dc" ' + K + '/><path d="M268 0 Q262 30 266 56" stroke="#7fb9dc" stroke-width="5" fill="none"/><path d="M52 60 q9 -12 18 0 M232 74 q9 -12 18 0 M214 140 q9 -12 18 0 M160 150 q9 -12 18 0" stroke="#c9a768" stroke-width="2.400" fill="none"/>' +
            CIDADE.map((p) => '<path d="M' + p[1] + ' ' + p[2] + ' L186 52" stroke="#b5894e" stroke-width="2" stroke-dasharray="4 5"/>').join('') +
            g(186, 56, .5, D.templo(0, 0, 1)) + rot(108, 44, T('Jerusalém'), 13) + feitos.map((i, j) => g(160 + j * 12, 74 + (j % 2) * 4, 1, GENTE(i + 1, .42))).join('') +
            CIDADE.map((p, i) => i >= NC || feitos.includes(i) ? VILA(p[1], p[2] + 4) + rot(p[1], p[2] + 17, T(p[0])) : '').join(''),
          alvos: CIDADE.slice(0, NC).map((p, i) => ({ i, nome: T(p[0]), area: [p[1] - 28, p[2] - 24, 56, 46], svg: '<ellipse class="an-pulsa" cx="' + p[1] + '" cy="' + (p[2] - 2) + '" rx="26" ry="17" fill="#ffd54a" opacity=".55"/>' + VILA(p[1], p[2] + 4) + g(p[1] + 17, p[2] + 5, 1, GENTE(i + 1, .42)) + rot(p[1], p[2] + 17, T(p[0])) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const POVO = (a) => [[22, 178], [58, 190], [262, 190], [298, 178], [40, 164], [282, 164]].map(([x, y], i) => g(x, y, 1, GENTE(i, i === 1 || i === 2 ? .85 : 1.05, a, x > 160))).join('');
      erros += await Painel.montar(el, { arte: TEMPLO() + POVO('ora') + g(160, 195, 1, REI(1.6, 'cima')),
        sub: T('No pátio do templo'), titulo: T('Monte a oração do rei'), texto: T('Diante de todos, Josafá lembrou como Deus é forte e contou a verdade: ele não sabia o que fazer. Toque nas partes na ordem certa.'),
        partes: nv === 0 ? [T('Não temos força.'), T('Não sabemos o que fazer,'), T('mas olhamos para ti.')] : [T('Nosso Deus, não temos força'), T('contra essa multidão.'), T('Não sabemos o que fazer,'), T('mas os nossos olhos'), T('estão voltados para ti.')] });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TEMPLO('gold') + E.luz(160, .28) + POVO('segura') + g(160, 195, 1, LEVITA(0, 1.65, 'aponta')) + g(106, 193, 1, REI(1.35, 'segura')),
        sub: T('A resposta de Deus'), pergunta: T('O Espírito do Senhor veio sobre Jaaziel, um levita da família de músicos. Que recado de Deus ele deu?'),
        opcoes: [T('"Não tenham medo. A batalha não é de vocês, é de Deus."'), T('"Fujam para bem longe."'), T('"Façam mais espadas."')], certa: 0, ref: '2 Crônicas 20:13-17',
        explica: T('Deus disse que eles não precisariam lutar: era só ficar firmes e ver o que ele ia fazer.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: TEMPLO('gold') + D.raios(160, 50, '#fff', .25) + E.curvado(86, 180, .95, '#a8683a', '#efe3c8') + E.curvado(236, 180, .95, '#4f7a9a', '#e9d8b4', true) + E.curvado(150, 196, 1.35, O_REI.c, '#f2cf5b') + g(28, 180, 1, LEVITA(0, 1.15, 'cima')) + g(294, 180, 1, LEVITA(2, 1.15, 'cima', true)),
        titulo: T('Todos adoraram'), fala: T('O rei se curvou com o rosto no chão, e o povo todo fez o mesmo. O exército ainda estava vindo, mas eles já agradeciam! Os levitas ficaram de pé e louvaram a Deus com voz bem alta.'), ref: '2 Crônicas 20:18-19', botao: T('Continuar') });
      if (!c.vivo()) return;
      const SOLDADO = (x, y, s) => g(x, y, s, R.guarda('#7a5a4a'));
      erros += await Painel.escolha(el, { arte: VALE() + D.sol(160, 88, 16) + g(110, 195, 1, REI(1.65, 'aponta')) + SOLDADO(232, 176, 1.05) + SOLDADO(262, 182, 1.1) + SOLDADO(294, 190, 1.2) + g(40, 190, 1, LEVITA(3, 1.3, 'segura')),
        sub: T('Bem cedo, no deserto de Tecoa'), pergunta: T('O rei disse: "Confiem no Senhor, e vocês estarão seguros!" Quem ele pôs para andar na frente dos soldados?'),
        opcoes: [T('Os cantores, louvando a Deus'), T('Os guerreiros mais fortes'), T('Os cavalos mais rápidos')], certa: 0, ref: '2 Crônicas 20:20-21',
        explica: T('Um coral na frente do exército! Cantar era um jeito de dizer: nós confiamos em Deus.') });
      if (!c.vivo()) return;
      const NS = [3, 4, 5][nv], LUG = [[160, 194], [96, 190], [226, 190], [38, 184], [284, 184]], INS = [LIRA, HARPA, '', LIRA, HARPA], CORES = ['#e3b23c', '#c94f4f', '#4a97cc', '#6aa84f', '#8d4fb0'];
      await Painel.tocar(el, { sub: T('O coral vai na frente'), ref: '2 Crônicas 20:21', titulo: T('Forme o coral'), total: NS,
        texto: T('Toque em cada levita para ele começar a cantar.'),
        fim: { titulo: T('"Deem graças ao Senhor!"'), texto: T('Todos cantavam juntos: "Deem graças ao Senhor, porque o seu amor dura para sempre!"') },
        desenho: (n, feitos) => {
          const um = (i, canta) => { const [x, y] = LUG[i]; return g(x, y, 1, LEVITA(i, i ? 1.3 : 1.45, INS[i] ? 'segura' : canta ? 'cima' : 'baixo', x > 170, INS[i])); };
          return { fundo: VALE() + D.sol(160, 88, 16) + [70, 128, 192, 252].map((x) => SOLDADO(x, 152, .6)).join('') + feitos.map((i) => um(i, true) + NOTA(LUG[i][0] + (i === 4 ? 14 : 26), LUG[i][1] - 90, 1, CORES[i])).join(''),
            alvos: LUG.slice(0, NS).map(([x, y], i) => ({ i, nome: T('Cantor {n}', { n: i + 1 }), area: [x - 28, y - 86, 56, 90], svg: '<ellipse class="an-pulsa" cx="' + x + '" cy="' + y + '" rx="27" ry="6" fill="#ffd54a" opacity=".7"/>' + um(i, false) })).filter((a) => !feitos.includes(a.i)) };
        } });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: VALE('day') + D.sol(272, 34, 15) + E.tenda(196, 140, .5, '#8a6a4a') + E.tenda(236, 136, .42, '#6b5a4a') + E.tenda(268, 142, .5, '#7a5a3a') + '<path d="M0 200 V150 Q44 142 92 156 L112 200Z" fill="#bfa474" ' + K + '/>' + g(36, 166, 1, REI(1.35, 'aponta')) + g(76, 176, 1, LEVITA(0, 1.2, 'cima')) + g(176, 194, 1, GENTE(0, 1.1, 'cima')) + g(216, 196, 1, GENTE(3, 1.1, 'abertos')),
        titulo: T('Deus venceu a batalha'), fala: T('Quando eles começaram a cantar, Deus confundiu os inimigos, e um povo se virou contra o outro. O povo de Judá chegou ao alto do deserto, olhou e viu que não havia mais perigo. Ninguém precisou usar a espada!'), ref: '2 Crônicas 20:22-24', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: VALE('gold') + D.raios(160, 70, '#fff', .25) + D.palmeira(24, 150, .8) + D.palmeira(300, 148, .85) + [[60, 176, 1], [104, 188, 2], [220, 188, 3], [262, 176, 4]].map(([x, y, i]) => g(x, y, 1, GENTE(i, 1.15, 'cima', x > 160))).join('') + g(160, 195, 1, REI(1.6, 'cima')),
        sub: T('O vale de Beraca'), pergunta: T('No quarto dia, todos se reuniram num vale antes de voltar para casa. Para quê?'),
        opcoes: [T('Para agradecer e louvar a Deus'), T('Para contar vantagem'), T('Para brigar pelos presentes')], certa: 0, ref: '2 Crônicas 20:25-26',
        explica: T('O lugar ganhou o nome de Beraca, que quer dizer "bênção". Eles pediram ajuda juntos e agradeceram juntos.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: D.ceu('day') + D.nuvem(40, 28, .8) + D.morros(112, '#cdbf8a', '#b9ae76') + g(246, 100, 1, D.templo(0, 0, .5)) + R.muro(168, 146, 156, 46, '#e2d3ae', true) + '<path d="M222 146 V118 Q240 100 258 118 V146Z" fill="#6b4a2c" ' + K + '/>' + D.chao(146, '#d9c290') + g(34, 194, 1, LEVITA(1, 1.35, 'segura', false, HARPA)) + g(88, 195, 1, LEVITA(0, 1.4, 'segura', false, LIRA)) + g(140, 194, 1, LEVITA(2, 1.3, 'baixo', false, TROMBETA)) + g(222, 195, 1, REI(1.5, 'baixo')) + g(266, 192, 1, GENTE(5, 1.2, 'cima', true)) + g(300, 188, 1, GENTE(0, 1.1, 'cima', true)) + NOTA(62, 100, 1, '#c94f4f') + NOTA(118, 92, 1, '#4a97cc'),
        titulo: T('De volta com música'), fala: T('Josafá e o povo voltaram a Jerusalém cheios de alegria e foram direto ao templo, com harpas, liras e trombetas. E Deus deu paz ao reino.'), ref: '2 Crônicas 20:27-30', botao: T('Continuar') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TEMPLO('dawn') + g(96, 195, 1, GENTE(1, 1.4, 'ora')) + g(160, 196, 1, D.P(0, 0, { c: '#6b8a5a', b: '#5a3a1c', k: 1, h: 0, a: 'ora', s: 1.15 })) + g(222, 195, 1, REI(1.55, 'ora', true)),
        sub: T('Para pensar'), pergunta: T('Você está com medo e não sabe o que fazer. O que o rei Josafá faria primeiro?'),
        opcoes: [T('Contaria tudo para Deus em oração'), T('Fingiria que não tem medo'), T('Desistiria')], certa: 0, ref: 'Salmos 56:3',
        explica: T('Sentir medo não é errado: até o rei sentiu! Ore, cante um louvor e chame alguém de confiança para orar com você.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Josafá'), T('Teve medo e buscou a Deus'), T('Ele pediu que todo o povo orasse com ele.'), '2 Crônicas 20:3'],
        [T('Jaaziel'), T('Deu o recado de Deus'), T('"A batalha não é de vocês, é de Deus."'), '2 Crônicas 20:15'],
        [T('Os cantores'), T('Foram na frente do exército'), T('Eles louvaram antes de ver a vitória.'), '2 Crônicas 20:21'],
        [T('As famílias de Judá'), T('Vieram orar em Jerusalém'), T('Até as crianças estavam lá, diante do Senhor.'), '2 Crônicas 20:13']];
      erros += await Painel.ligar(el, { arte: TEMPLO() + g(44, 194, 1, GENTE(1, 1.35, 'segura')) + g(116, 194, 1, REI(1.5)) + g(196, 194, 1, LEVITA(0, 1.45, 'aponta')) + g(268, 194, 1, LEVITA(1, 1.4, 'segura', true, LIRA)),
        sub: T('Cada um ajudou'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('josafa'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: TEMPLO('gold') + D.raios(160, 60, '#fff', .28) + g(66, 194, 1, LEVITA(1, 1.4, 'segura', false, HARPA)) + g(160, 195, 1, REI(1.75, 'cima')) + g(254, 194, 1, LEVITA(0, 1.4, 'segura', true, LIRA)) + NOTA(104, 74, 1.1, '#c94f4f') + NOTA(226, 78, 1.1, '#4a97cc'),
        titulo: T('Louve antes de ver a vitória!'), texto: T('Josafá não sabia o que fazer, mas sabia para quem olhar. Quando o medo chegar, ore, cante e confie: Deus está com você.'),
        verso: T('Deem graças ao Senhor, porque o seu amor dura para sempre.'), ref: '2 Crônicas 20:21', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
