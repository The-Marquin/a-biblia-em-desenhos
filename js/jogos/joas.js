/* Joás, o menino rei (2 Reis 11–12; 2 Crônicas 22:10–24:14). A maldade de Atalia é contada com cuidado, sem mostrar violência. Etapas:
   1. Um bebê em perigo (11:1). 2. A tia corajosa (11:2). 3. O esconderijo (11:2-3), com Painel.tocar. 4. Seis anos no templo (11:3), com Painel.tocar.
   5. O plano de Joiada (11:4-8). 6. Os guardas em volta do rei (11:9-11), com Painel.tocar. 7. A coroação (11:12), com Painel.montar.
   8. A aliança (11:13-20). 9. O templo quebrado (2 Crônicas 24:4-7). 10. O cofre (12:9; 2 Crônicas 24:8-11), com Painel.tocar.
   11. A reforma (12:11-14), com Painel.tocar. 12. Gente honesta (12:15). 13. Para pensar (Provérbios 13:20). 14. Quem foi quem.
   Época: por volta de 835 a.C., em Jerusalém. O templo é o de Salomão, com as duas colunas de bronze; o rei ficava junto a uma
   delas (11:14). As moedas ainda não existiam em Judá: a oferta era prata em pedaços, pesada na balança. */
Jogos.registrar('joas', (() => {
  const D = window.D, E = window.EPOCA, R = window.REINOS, g = E.g;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'stroke="#22303c" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const JEOSEBA = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#2f7f8a', b: '#f2cf5b', m: 1, v: '#f4e6d0', k: 1, h: 0, a: a || 'baixo', s, f }), R.LISTRAS + R.barra('#1f5660', '#f2cf5b') + (mais || ''));
  const AMA = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#a8683a', b: '#5a3a1c', m: 1, v: '#e9d8b4', k: 2, h: 0, a: a || 'baixo', s, f }), R.barra('#6b3f20', '#f0d9a4') + (mais || ''));
  const JOIADA = (s, a, f, mais) => R.veste(D.P(0, 0, { c: '#fbf6e8', b: '#3a5aa8', d: '#dcd7ca', h: 3, k: 1, u: '#ffffff', a: a || 'baixo', s, f }), '<path d="M-2 -23 L-4 -6 L0 -6 L3 -23Z" fill="#3a5aa8" stroke="#22303c" stroke-width="1"/>' + R.barra('#3a5aa8', '#f2cf5b') + (mais || ''));
  const O_JOAS = { c: '#c0562f', b: '#f2cf5b', k: 1, h: 0 };
  const JOAS = (s, a, f, rei) => R.veste(D.P(0, 0, Object.assign({}, O_JOAS, { r: rei ? 1 : 0, a: a || 'baixo', s, f })), R.barra('#7f3018', '#f2cf5b') + (rei ? R.xale('#5a3a8a', '#f2cf5b') : ''));
  const REI = (s, a, f) => R.veste(D.P(0, 0, Object.assign({}, O_JOAS, { r: 1, d: true, a: a || 'baixo', s, f })), R.LISTRAS + R.barra('#7f3018', '#f2cf5b') + R.xale('#5a3a8a', '#f2cf5b'));
  /* guarda levita com a lança e o escudo que tinham sido de Davi (11:10) */
  const GUARDA = (i, s, f) => R.veste(D.P(0, 0, { c: ['#4f6f9a', '#5f7f5a', '#7a5a8a'][i % 3], b: '#5a3a1c', k: 1 + i % 2, h: i % 2, d: true, u: '#e9d8b4', a: 'segura', s, f }), R.barra('#3a3a52', '#e3c884') +
    '<path d="M13 -72 V0" stroke="#22303c" stroke-width="4.400"/><path d="M13 -72 V0" stroke="#8a5a32" stroke-width="2.200"/><path d="M13 -84 l3.800 12 h-7.600Z" fill="#e3c04e" ' + F + '/><path d="M-19 -33 Q-8 -39 3 -33 V-19 Q1 -9 -8 -5 Q-17 -9 -19 -19Z" fill="#e3b23c" ' + F + '/><path d="M-14 -30 Q-8 -33.500 -2 -30 V-20 Q-3 -13 -8 -10 Q-13 -13 -14 -20Z" fill="none" stroke="#8a5f1a" stroke-width="1.400"/>');
  const GENTE = (i, s, a, f) => { const m = i % 2; return R.veste(D.P(0, 0, { c: ['#a8683a', '#4f7a9a', '#6b8a5a', '#b5533c', '#7f6bb0', '#c9a24a'][i % 6], b: '#5a3a1c', m, v: m ? ['#e9d8b4', '#f1ead6'][(i >> 1) % 2] : 0, u: !m && i % 4 === 0 ? '#efe3c8' : 0, k: 1 + (i >> 1) % 2, h: i % 3, d: !m, a: a || 'baixo', s, f }), R.barra('#5a3a2a', '#eadbb0')); };
  /* um quarto dos lados do templo (1 Reis 6:5): pedra, vigas de cedro e uma janela estreita no alto */
  const QUARTO = (luz) => '<rect width="320" height="200" fill="#d8c08a"/>' + R.muro(0, 150, 320, 150, '#d8c08a') + '<path d="M0 12 H320" stroke="#22303c" stroke-width="13"/><path d="M0 12 H320" stroke="#8a5230" stroke-width="9"/>' + [30, 95, 160, 225, 290].map((x) => '<circle cx="' + x + '" cy="12" r="5" fill="#6f3f22" ' + F + '/>').join('') +
    '<path d="M150 66 V40 Q160 30 170 40 V66Z" fill="' + (luz || '#8fc6e6') + '" ' + K + '/><rect y="150" width="320" height="50" fill="#b08a56"/><path d="M0 150 H320" ' + K + '/><path d="M0 167 H320 M0 185 H320 M60 150 L46 200 M160 150 V200 M260 150 L274 200" stroke="#8f6c3c" stroke-width="1.400"/><path d="M0 0 H320 V200 H0Z" fill="#2a1c30" opacity=".12"/>';
  const BERCO = (x, y, s, cheio) => g(x, y, s, '<path d="M-30 -3 Q0 7 30 -3" stroke="#22303c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-30 -3 Q0 7 30 -3" stroke="#8a5a32" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-28 -24 H28 L22 -1 H-22Z" fill="#c9954e" ' + K + '/><path d="M-26 -17 H26 M-24 -10 H24 M-16 -23 L-12 -2 M0 -23 V-2 M16 -23 L12 -2" stroke="#8a5f2c" stroke-width="1.500"/>' +
    (cheio ? '<circle cx="-15" cy="-28" r="8" fill="#c98d62" ' + K + '/><path d="M-19 -28 q2 1.600 4 0 M-13 -28 q2 1.600 3.600 0" stroke="#22303c" stroke-width="1.300" fill="none"/><path d="M-23 -29 Q-21 -38 -13 -36 Q-18 -34 -20 -28Z" fill="#2e1d14" ' + F + '/><path d="M-9 -23 Q-8 -34 6 -33 Q22 -32 26 -23Z" fill="#f4ecd8" ' + F + '/>' : ''));
  const MANTA = (x, y, s) => g(x, y, s, '<path d="M-20 0 V-9 Q0 -14 20 -9 V0Z" fill="#7a5a9a" ' + F + '/><path d="M-20 -9 V-17 Q0 -22 20 -17 V-9 Q0 -14 -20 -9Z" fill="#9a7ab8" ' + F + '/><path d="M-12 -20 V-1 M12 -20 V-1" stroke="#f2cf5b" stroke-width="2"/>');
  const LEITE = (x, y, s) => E.jarro(x, y, s, '#d98a52');
  /* cofre do templo: arca de madeira com um furo na tampa (12:9) */
  const COFRE = (x, y, s, cheio) => g(x, y, s, '<ellipse cy="1" rx="48" ry="6" opacity=".18"/><path d="M-40 -34 H40 V0 H-40Z" fill="#a8703c" ' + K + '/><path d="M-44 -46 H44 V-34 H-44Z" fill="#c08a4e" ' + K + '/><path d="M-10 -44 H10 V-39 H-10Z" fill="#2c1c10" ' + F + '/><path d="M-28 -34 V0 M28 -34 V0 M-40 -17 H40" stroke="#6f4622" stroke-width="1.800"/><path d="M-32 -46 V0 M32 -46 V0" stroke="#e3b23c" stroke-width="4"/><circle cy="-20" r="4.500" fill="#e3b23c" ' + F + '/>' +
    (cheio ? '<g class="an-pulsa"><path d="M-24 -52 l4 -9 M0 -54 v-10 M24 -52 l-4 -9" stroke="#ffd54a" stroke-width="3" stroke-linecap="round"/></g>' : ''));
  const PRATA = '<ellipse cy="2" rx="13" ry="3.500" opacity=".18"/><path d="M-12 -1 L-9 -9 H-1 L1 -1Z" fill="#dfe5ea" ' + F + '/><path d="M0 1 L3 -7 H10 L13 1Z" fill="#c3ccd3" ' + F + '/><path d="M-5 -8 L-2 -15 H5 L7 -8Z" fill="#eef2f5" ' + F + '/>';
  /* o rei no lugar dele, junto à coluna (11:14) */
  const TEMPLO = R.templo;

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      const PALACIO = '<rect width="320" height="200" fill="#e2c48c"/>' + R.muro(0, 150, 320, 150, '#e2c48c') + '<path d="M118 150 V54 Q160 20 202 54 V150Z" fill="#26304e" ' + K + '/>' + g(160, 70, 1, '<circle cx="-14" cy="6" r="1.600" fill="#fff"/><circle cx="10" cy="-8" r="1.600" fill="#fff"/><circle cx="22" cy="20" r="1.400" fill="#fff"/>') + '<path d="M120 150 V118 Q160 104 200 120 V150Z" fill="#3a4a4a"/><path d="M20 0 H50 V128 Q34 138 20 128Z M270 0 H300 V128 Q286 138 270 128Z" fill="#7a2f4a" ' + K + '/><rect y="150" width="320" height="50" fill="#b98f5a"/><path d="M0 150 H320" ' + K + '/><path d="M0 167 H320 M0 185 H320 M60 150 L46 200 M160 150 V200 M260 150 L274 200" stroke="#97703f" stroke-width="1.400"/>';
      await Painel.conversa(el, { arte: PALACIO + R.lampada(66, 108, .9) + '<path d="M50 110 h32 v5 h-32Z" fill="#8a5a32" ' + F + '/>' + g(110, 196, 1, AMA(1.5, 'segura', false, R.bebe())) + g(212, 196, 1, JEOSEBA(1.6, 'abertos', true)),
        titulo: T('Joás, o menino rei'), fala: T('O rei de Judá tinha morrido. A mãe dele, Atalia, queria mandar sozinha no país e começou a fazer mal à própria família do rei. Um dos príncipes era só um bebê. O nome dele era Joás, e ele estava em perigo.'), ref: '2 Reis 11:1', botao: T('Começar a aventura') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: D.ceu('night') + D.estrelas(26, 8, 70) + D.lua(280, 30) + E.casa(4, 134, 66, 60, '#8a7a68') + E.casa(252, 134, 66, 54, '#7f7060') + '<path d="M0 134 H320 V200 H0Z" fill="#6f6250"/><path d="M0 134 H320" ' + K + '/><path d="M0 152 H320 M0 174 H320 M70 134 L52 200 M160 134 V200 M250 134 L268 200" stroke="#5a4e40" stroke-width="1.400"/>' + g(176, 134, .62, '<path d="M-56 0 V-92 H56 V0Z" fill="#b8a884" ' + K + '/><path d="M-62 -92 v-10 H62 v10Z" fill="#c9962e" ' + K + '/><path d="M-18 0 V-68 H18 V0Z" fill="#ffd98a" ' + K + '/>') + g(126, 196, 1, JEOSEBA(1.6, 'segura', false, R.bebe())) + g(66, 194, 1, AMA(1.4, 'segura', false, '<path d="M11 -26 V-34" stroke="#8a5a32" stroke-width="2"/>' + g(11, -34, .5, R.lampada(0, 0, 1)))),
        sub: T('A tia corajosa'), pergunta: T('Jeoseba, a tia de Joás, soube do perigo. O que ela fez?'),
        opcoes: [T('Pegou o bebê e o escondeu com a ama'), T('Foi embora sem ele'), T('Contou tudo para Atalia')], certa: 0, ref: '2 Reis 11:2',
        explica: T('A ama era a moça que cuidava do bebê. Jeoseba era casada com o sacerdote Joiada (2 Crônicas 22:11), por isso conhecia bem o templo.') });
      if (!c.vivo()) return;
      const br = (x, rx) => '<ellipse cx="' + x + '" cy="194" rx="' + rx + '" ry="6" fill="#ffd54a" opacity=".55"/>';
      const COISAS = [
        ['O berço de cesto', [18, 152, 62, 46], () => br(48, 30) + BERCO(48, 194, .8), () => BERCO(160, 176, 1.25, true)],
        ['A manta', [96, 152, 52, 46], () => br(122, 25) + MANTA(122, 194, .95), () => MANTA(242, 172, 1.1)],
        ['O jarro de leite', [166, 152, 44, 46], () => br(188, 18) + LEITE(188, 194, .8), () => LEITE(86, 172, 1)],
        ['A lamparina', [228, 152, 48, 46], () => br(252, 20) + R.lampada(252, 192, .9), () => '<path d="M230 92 h40 v6 h-40Z" fill="#8a5a32" ' + F + '/>' + R.lampada(250, 90, 1)]];
      await Painel.tocar(el, { sub: T('Um esconderijo no templo'), ref: '2 Reis 11:2-3', titulo: T('Prepare o cantinho do bebê'), total: 4,
        texto: T('O templo tinha quartos onde quase ninguém entrava. Toque em cada coisa para pôr no lugar, sem fazer barulho.'),
        fim: { titulo: T('Shhh... ele dormiu'), texto: T('Joás ficou seguro na casa do Senhor. E Atalia nem imaginava.') },
        desenho: (n, feitos) => ({ fundo: QUARTO('#4a5f8a') + COISAS.map((m, i) => feitos.includes(i) ? m[3]() : '').join('') + (n >= 4 ? g(40, 190, 1, AMA(1.25, 'ora')) + g(288, 190, 1, JEOSEBA(1.3, 'segura', true)) : g(300, 172, 1, JEOSEBA(1.1, 'segura', true, feitos.includes(0) ? '' : R.bebe())) + g(28, 156, 1, AMA(.95, 'aponta'))),
          alvos: COISAS.map((m, i) => ({ i, nome: T(m[0]), area: m[1], svg: feitos.includes(i) ? '' : m[2]() })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      await Painel.tocar(el, { sub: T('Seis anos escondido'), ref: '2 Reis 11:3', titulo: T('Conte os seis anos'), total: 6,
        texto: T('Joás cresceu dentro do templo, com a tia Jeoseba e o tio Joiada. Toque nele a cada ano e veja como ele cresce!'),
        fim: { titulo: T('Seis anos se passaram!'), texto: T('Ele aprendeu a andar, a falar e a ouvir a palavra de Deus. Só quem cuidava dele sabia o segredo.') },
        desenho: (n) => {
          const s = .62 + n * .1, x = 160;
          const marcas = Array.from({ length: n }, (_, i) => '<path d="M214 ' + (152 - i * 8) + ' h12" stroke="#7f3018" stroke-width="2.600" stroke-linecap="round"/>').join('');
          const bebe = BERCO(x, 192, 1.15, true), menino = g(x, 194, 1, JOAS(s + .22, n >= 6 ? 'cima' : 'abertos'));
          return { fundo: QUARTO('#aee0f5') + E.luz(160, .2) + '<path d="M210 156 V84" stroke="#a8875a" stroke-width="2"/>' + marcas + g(60, 195, 1, JEOSEBA(1.5, 'abertos')) + g(274, 195, 1, JOIADA(1.55, 'segura', true, '<path d="M-9 -27 H11 V-17 H-9Z" fill="#f0dcae" ' + F + '/><path d="M-6 -24 h13 M-6 -20.500 h9" stroke="#8a6a3a" stroke-width="1.200"/>')) + (n >= 6 ? menino : '') + (n ? '<text x="112" y="62" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="34" fill="#a8323a" stroke="#fff" stroke-width="5" paint-order="stroke">' + n + '</text>' : ''),
            alvos: [{ i: 0, nome: 'Joás', area: [112, 108, 96, 90], svg: '<ellipse cx="160" cy="194" rx="42" ry="7" fill="#ffd54a" opacity=".6"/>' + (n ? menino : bebe) }] };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: QUARTO('#aee0f5') + g(84, 195, 1, JOIADA(1.65, 'aponta')) + g(146, 195, 1, JOAS(1.25, 'segura')) + g(212, 195, 1, GUARDA(0, 1.45, true)) + g(278, 194, 1, GUARDA(1, 1.4, true)),
        sub: T('O plano de Joiada'), pergunta: T('No sétimo ano, Joiada chamou os chefes da guarda e mostrou o filho do rei. O que ele pediu?'),
        opcoes: [T('Que protegessem o menino de todos os lados'), T('Que levassem o menino para longe'), T('Que esquecessem o que viram')], certa: 0, ref: '2 Reis 11:4-8',
        explica: T('Eles fizeram uma promessa diante de Deus. Joás era o rei de verdade, da família de Davi, e o povo precisava saber.') });
      if (!c.vivo()) return;
      const NG = [4, 5, 6][nv], PG = [[96, 190], [224, 190], [52, 182], [268, 182], [27, 168], [293, 168]].slice(0, NG);
      await Painel.tocar(el, { sub: T('O grande dia'), ref: '2 Reis 11:9-11', titulo: T('Ponha os guardas em volta do rei'), total: NG,
        texto: T('Os guardas receberam as lanças e os escudos que tinham sido do rei Davi. Toque nos lugares marcados para eles ficarem em volta do menino.'),
        fim: { titulo: T('Ninguém passa!'), texto: T('De um lado ao outro do templo, todos cuidavam do menino.') },
        desenho: (n, feitos) => ({ fundo: TEMPLO() + g(136, 176, 1, JOIADA(1.25, 'segura')) + g(172, 178, 1, JOAS(1, n >= NG ? 'abertos' : 'segura')) + feitos.slice().sort((a, b) => PG[a][1] - PG[b][1]).map((i) => g(PG[i][0], PG[i][1], 1, GUARDA(i, 1.25, PG[i][0] > 160))).join(''),
          alvos: PG.map((p, i) => ({ i, nome: T('Um lugar para o guarda'), area: [p[0] - 24, p[1] - 44, 48, 52], svg: '<g class="an-pulsa"><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="22" ry="8" fill="#ffd54a" opacity=".75" stroke="#b5852a" stroke-width="1.500" stroke-dasharray="4 3"/><path d="M' + p[0] + ' ' + (p[1] - 8) + ' l-8 -12 h5 v-12 h6 v12 h5Z" fill="#fff6c8" ' + F + '/></g>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const COROA = (x, y, s) => g(x, y, s, '<path d="M-12 0 L-15 -14 L-7 -8 L0 -19 L7 -8 L15 -14 L12 0Z" fill="#f2cf5b" ' + K + '/><circle cy="-6" r="2.200" fill="#c8402f"/><circle cx="-7" cy="-4.500" r="1.600" fill="#3a8ac0"/><circle cx="7" cy="-4.500" r="1.600" fill="#3a8ac0"/>');
      erros += await Painel.montar(el, { arte: TEMPLO('gold') + E.luz(160, .3) + g(52, 184, 1, GUARDA(0, 1.2)) + g(270, 184, 1, GUARDA(1, 1.2, true)) + g(166, 194, 1, JOAS(1.25, 'segura')) + g(112, 195, 1, JOIADA(1.6, 'aponta')) + COROA(165, 112, 1),
        sub: T('A coroação'), titulo: T('O que aconteceu primeiro?'), texto: T('Joiada trouxe o menino para fora, diante de todo o povo. Toque nas partes na ordem da história.'),
        partes: nv === 0 ? [T('Puseram a coroa nele,'), T('derramaram óleo na cabeça dele'), T('e gritaram: "Viva o rei!"')] : [T('Puseram a coroa nele,'), T('entregaram o livro da Lei,'), T('derramaram óleo na cabeça dele'), T('e gritaram: "Viva o rei!"')] });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: TEMPLO() + [[20, 178], [58, 190], [262, 190], [300, 178]].map(([x, y], i) => g(x, y, 1, GENTE(i, 1.2, 'cima', x > 160))).join('') + g(116, 194, 1, JOIADA(1.6, 'cima')) + g(172, 194, 1, JOAS(1.3, 'cima', false, true)) + g(216, 190, 1, JEOSEBA(1.3, 'segura', true)),
        titulo: T('Um rei de sete anos'), fala: T('As trombetas tocaram, e o povo bateu palmas. Atalia ouviu a festa e gritou: "Traição!" Mas naquele dia ela perdeu o trono, e a maldade dela acabou. Joiada fez uma aliança: o rei e o povo seriam do Senhor. E a cidade ficou em paz.'), ref: '2 Reis 11:17-21', botao: T('Continuar') });
      if (!c.vivo()) return;
      /* rachaduras do templo, no lugar em que aparecem */
      const RACHA = (x, y, s) => g(x, y, s, '<path d="M-3 -15 L3 -7 L-4 1 L5 8 L0 16 M3 -7 L10 -9 M-4 1 L-12 3" stroke="#4a3420" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
      const LR = [[118, 62], [204, 78], [44, 104], [276, 106], [118, 96], [204, 46]].slice(0, [4, 5, 6][nv]);
      erros += await Painel.escolha(el, { arte: TEMPLO() + LR.map((p) => RACHA(p[0], p[1], .8)).join('') + D.pedra(66, 146, 8) + D.pedra(250, 150, 9) + D.pedra(84, 152, 5) + g(146, 196, 1, REI(1.7, 'aponta')) + g(218, 195, 1, JOIADA(1.55, 'segura', true)),
        sub: T('O rei cresceu'), pergunta: T('Joás cresceu e olhou para o templo onde tinha sido criado. As paredes estavam rachadas e faltavam pedaços. O que ele quis fazer?'),
        opcoes: [T('Consertar a casa do Senhor'), T('Derrubar tudo'), T('Fingir que não viu')], certa: 0, ref: '2 Crônicas 24:4-7',
        explica: T('Aquele lugar tinha protegido Joás quando ele era bebê. Agora era a vez dele de cuidar do templo.') });
      if (!c.vivo()) return;
      const NO = [5, 6, 7][nv], PO = [[30, 190], [76, 196], [244, 196], [290, 190], [54, 168], [268, 168], [22, 156]].slice(0, NO);
      await Painel.tocar(el, { sub: T('O cofre da oferta'), ref: '2 Reis 12:9', titulo: T('Encha o cofre'), total: NO,
        texto: T('Joiada pegou uma arca, fez um furo na tampa e a colocou perto do altar. Naquele tempo, a oferta era prata em pedaços. Toque nas ofertas para pôr no cofre.'),
        fim: { titulo: T('O cofre ficou cheio!'), texto: T('Cada um deu com alegria, o quanto podia. Juntando tudo, deu para começar a obra.') },
        desenho: (n, feitos) => ({ fundo: TEMPLO() + COFRE(160, 186, 1.35, n > 0) + g(110, 168, 1, JOIADA(1.15, 'aponta')) + g(212, 168, 1, REI(1.15, n >= NO ? 'cima' : 'segura', true)) + feitos.map((i) => g(PO[i][0], PO[i][1] - 4, 1, GENTE(i, .9, 'cima', PO[i][0] > 160))).join(''),
          alvos: PO.map((p, i) => ({ i, nome: T('Uma oferta de prata'), area: [p[0] - 21, p[1] - 58, 42, 62], svg: g(p[0], p[1] - 4, 1, GENTE(i, .9, 'segura', p[0] > 160)) + '<circle class="an-pulsa" cx="' + p[0] + '" cy="' + (p[1] - 25) + '" r="15" fill="#ffd54a" opacity=".6"/>' + g(p[0], p[1] - 20, .95, PRATA) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const ANDAIME = '<path d="M92 126 V40 M228 126 V40 M92 84 H104 M216 84 H228 M92 56 H104 M216 56 H228" stroke="#22303c" stroke-width="5.500" stroke-linecap="round"/><path d="M92 126 V40 M228 126 V40 M92 84 H104 M216 84 H228 M92 56 H104 M216 56 H228" stroke="#b5803f" stroke-width="2.800" stroke-linecap="round"/>';
      const PEDREIRO = (i, s, a, f) => R.veste(D.P(0, 0, { c: ['#8f6a3f', '#6f7f5a', '#7a6a8a'][i % 3], b: '#4a3018', k: 1 + i % 2, h: i % 2, d: true, u: i % 2 ? '#e9d8b4' : 0, a: a || 'cima', s, f }), '<path d="M-6 -23 L-8 -5 H8 L6 -23Z" fill="#c9a06a" ' + F + '/>');
      await Painel.tocar(el, { sub: T('Mãos à obra'), ref: '2 Reis 12:11-14', titulo: T('Conserte o templo'), total: LR.length,
        texto: T('Carpinteiros, pedreiros e cortadores de pedra foram trabalhar. Toque em cada rachadura para consertar a parede.'),
        fim: { titulo: T('Ficou firme e bonito!'), texto: T('A casa do Senhor foi consertada, pedra por pedra.') },
        desenho: (n, feitos) => ({ fundo: TEMPLO(n >= LR.length ? 'gold' : 'day') + (n >= LR.length ? D.raios(160, 60, '#fff', .3) : ANDAIME) + feitos.map((i) => g(LR[i][0], LR[i][1], 1, '<path d="M-9 -8 H9 V8 H-9Z" fill="#f8edcf" stroke="#c9b27c" stroke-width="1.500"/><path d="M-9 0 H9 M0 -8 V0" stroke="#d3c096" stroke-width="1.300"/>')).join('') + g(92, 197, 1, PEDREIRO(0, 1.3, n >= LR.length ? 'cima' : 'aponta')) + g(230, 197, 1, PEDREIRO(1, 1.3, n >= LR.length ? 'cima' : 'segura', true)) + g(160, 196, 1, REI(1.4, 'abertos')) + D.pedra(28, 188, 9) + D.pedra(46, 193, 7) + '<path d="M266 192 h40 M270 186 h32" stroke="#22303c" stroke-width="7" stroke-linecap="round"/><path d="M266 192 h40 M270 186 h32" stroke="#b5803f" stroke-width="4" stroke-linecap="round"/>',
          alvos: LR.map((p, i) => ({ i, nome: T('Uma rachadura'), area: [p[0] - 23, p[1] - 22, 46, 44], svg: '<circle class="an-pulsa" cx="' + p[0] + '" cy="' + p[1] + '" r="17" fill="#ffd54a" opacity=".6"/>' + RACHA(p[0], p[1], .9) })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      const BALANCA = g(160, 180, 1.2, '<path d="M0 0 V-46 M-26 -42 Q0 -50 26 -42 M-12 0 H12" stroke="#22303c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 0 V-46 M-26 -42 Q0 -50 26 -42 M-12 0 H12" stroke="#d99a3a" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M-26 -42 L-35 -20 M-26 -42 L-17 -20 M26 -42 L17 -20 M26 -42 L35 -20" stroke="#22303c" stroke-width="1.300"/><path d="M-37 -20 H-15 Q-18 -12 -26 -12 Q-34 -12 -37 -20Z M15 -20 H37 Q34 -12 26 -12 Q18 -12 15 -20Z" fill="#e3b23c" ' + F + '/>' + g(-26, -20, .6, PRATA) + '<path d="M20 -20 v-6 h12 v6Z" fill="#7d8790" ' + F + '/>');
      erros += await Painel.escolha(el, { arte: QUARTO('#aee0f5') + '<path d="M108 200 V182 H212 V200Z" fill="#a8703c" ' + K + '/>' + BALANCA + g(66, 196, 1, JOIADA(1.6, 'aponta')) + g(256, 196, 1, PEDREIRO(0, 1.55, 'abertos', true)),
        sub: T('Gente de confiança'), pergunta: T('A prata era pesada e entregue aos chefes da obra para pagar os trabalhadores. Por que ninguém precisou pedir contas a eles?'),
        opcoes: [T('Porque eles eram honestos'), T('Porque ninguém se importava'), T('Porque sobrou muita prata')], certa: 0, ref: '2 Reis 12:15',
        explica: T('A Bíblia fez questão de contar isso! Ser honesto quando ninguém está olhando também agrada a Deus.') });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: TEMPLO('gold') + g(110, 195, 1, JOIADA(1.6, 'abertos')) + g(176, 195, 1, JOAS(1.35, 'segura', true, true)) + g(236, 195, 1, JEOSEBA(1.5, 'abertos', true)),
        sub: T('Para pensar'), pergunta: T('Joás fez o que era certo enquanto ouvia Joiada. Mais tarde, ouviu maus conselhos e errou. Quem você deve ouvir?'),
        opcoes: [T('Quem ama a Deus e quer o meu bem'), T('Quem manda fazer coisas erradas escondido'), T('Quem grita mais alto')], certa: 0, ref: 'Provérbios 13:20',
        explica: T('Um bom conselho vale muito, mas cada um também precisa guardar a palavra de Deus no próprio coração.') });
      if (!c.vivo()) return;
      const pares = [
        [T('Jeoseba'), T('Escondeu o bebê'), T('A tia corajosa salvou a vida de Joás.'), '2 Reis 11:2'],
        [T('Joiada'), T('Ensinou o menino rei'), T('O sacerdote cuidou de Joás e o ajudou a seguir a Deus.'), '2 Reis 12:2'],
        [T('Joás'), T('Foi rei aos sete anos'), T('Quando cresceu, mandou consertar o templo.'), '2 Reis 11:21'],
        [T('Os chefes da obra'), T('Trabalharam com honestidade'), T('Ninguém precisou desconfiar deles.'), '2 Reis 12:15']];
      erros += await Painel.ligar(el, { arte: TEMPLO() + g(46, 195, 1, JEOSEBA(1.45, 'segura', false, R.bebe())) + g(120, 195, 1, JOIADA(1.5, 'segura')) + g(188, 195, 1, JOAS(1.2, 'cima', false, true)) + g(264, 195, 1, PEDREIRO(0, 1.45, 'aponta', true)),
        sub: T('Cada um na história'), titulo: T('Quem foi quem?'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('joas'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: TEMPLO('gold') + D.raios(160, 60, '#fff', .3) + g(94, 195, 1, JOIADA(1.55, 'cima')) + g(160, 196, 1, JOAS(1.6, 'cima', false, true)) + g(228, 195, 1, JEOSEBA(1.5, 'cima', true)),
        titulo: T('Viva o rei!'), texto: T('Deus cuidou de um bebê escondido e cumpriu a promessa feita a Davi. Ninguém é pequeno demais para Deus. E pessoas corajosas, como Jeoseba e Joiada, fazem muita diferença.'),
        verso: T('Joás fez o que era certo aos olhos do Senhor enquanto Joiada o ensinou.'), ref: '2 Reis 12:2', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
