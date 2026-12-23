/* Jeremias e a esperança de Jerusalém (Jeremias 1, 29, 31, 32, 36 e 38; 2 Reis 25; Lamentações 3). Aventura em etapas:
   1. O chamado (1:6-9). 2. O rolo (36:2-4), com Painel.tocar. 3. O rei queima o rolo (36:22-32).
   4. A cisterna e Ebede-Meleque (38:6-13), com Painel.tocar. 5. O campo comprado (32:9-15).
   6. A cidade cai (2 Reis 25:8-11): só a fumaça ao longe e o povo no caminho, sem cenas violentas.
   7. A carta aos que moravam na Babilônia (29:4-7), com Painel.tocar. 8. O futuro e a esperança (29:11), com Painel.montar.
   9. Deus cumpriu, com Painel.ligar.
   Época: Judá, de uns 626 a 586 a.C. Livro em rolo, escrito em colunas da direita para a esquerda;
   na Babilônia, casas de tijolo de barro, canais, tamareiras e a torre em degraus. */
Jogos.registrar('jeremias', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const JER = (s, a, f, h) => D.P(0, 0, { c: '#7a6a55', b: '#c9a46a', d: true, h: h === undefined ? 3 : h, k: 0, a: a || 'baixo', s: s || 1, f });
  const BARUQUE = (s, a, f) => D.P(0, 0, { c: '#4a7a8a', b: '#d9c08a', d: true, h: 1, k: 1, u: '#efe6d0', a: a || 'baixo', s: s || 1, f });
  const EBEDE = (s, a, f) => D.P(0, 0, { c: '#e9dcc0', b: '#a83a3a', h: 1, k: '#6b432a', a: a || 'baixo', s: s || 1, f });
  const POVO = (i, s, a, f, o) => D.P(0, 0, { c: ['#5a7a8a', '#a8683a', '#6b8a5a', '#8a5a7a', '#b5903a'][i % 5], b: '#5a3a1c', m: i % 2, v: i % 2 ? '#e9d8b4' : 0, k: (i + 1) % 3, h: i % 3, d: i % 2 === 0, a: a || 'baixo', s: s || .9, f, o });
  /* Jerusalém com o templo no alto, antes da queda */
  const JERUSALEM = (ceu) => D.ceu(ceu || 'day') + D.nuvem(30, 30, .8) + '<path d="M-10 150 Q60 96 150 92 Q250 90 330 150Z" fill="#b9a56a" ' + K + '/>' + D.templo(166, 100, .74) + D.casa(66, 128, 30, 26, '#ead3a2') + D.casa(98, 124, 24, 30, '#f1dcae') + D.casa(218, 124, 28, 28, '#e3c894') + D.casa(246, 128, 30, 24, '#ead3a2') + D.muralha(30, 150, 260, 26, '#d3b67c') + D.chao(148, '#cfb67e');
  /* o rolo aberto, com colunas da direita para a esquerda */
  const cxR = (i, n) => 280 - (i + .5) * 240 / n;
  const LINHAS = (i, n) => { const w = 240 / n - 14, x = cxR(i, n) + w / 2; return [0, 1, 2, 3, 4, 5, 6].map((l) => '<path d="M' + x + ' ' + (62 + l * 10) + ' h' + -(w * (l === 6 ? .5 : 1 - (l * 3 + i) % 4 * .05)) + '" stroke="#4a3a28" stroke-width="2.6" stroke-dasharray="7 2 4 2 9 3" stroke-linecap="round"/>').join(''); };
  const ROLO = '<rect x="36" y="44" width="248" height="92" fill="#fbf0d4" ' + K + '/><path d="M36 56 H284 M36 126 H284" stroke="#e3d2a6" stroke-width="1.6"/>' + [28, 292].map((x) => '<rect x="' + (x - 9) + '" y="36" width="18" height="108" rx="8" fill="#ead7ac" ' + K + '/><path d="M' + (x - 3) + ' 40 V140 M' + (x + 3) + ' 40 V140" stroke="#c9b07a" stroke-width="1.6"/><rect x="' + (x - 4) + '" y="24" width="8" height="13" rx="3" fill="#a66a3a" ' + K + '/><rect x="' + (x - 4) + '" y="143" width="8" height="13" rx="3" fill="#a66a3a" ' + K + '/>').join('');
  const MESA = '<rect width="320" height="200" fill="#c9a878"/><path d="M0 40 H320 M0 84 H320 M0 128 H320 M60 0 V40 M210 0 V40 M130 40 V84 M270 40 V84 M40 84 V128 M190 84 V128" stroke="#ae8c5c" stroke-width="1.8"/><rect y="150" width="320" height="50" fill="#8a5a32" ' + K + '/><path d="M0 166 H320 M0 184 H320" stroke="#6f4526" stroke-width="1.8"/>';
  const CALAMO = (x, y) => '<path d="M' + x + ' ' + y + ' l22 -30" stroke="#22303c" stroke-width="5" stroke-linecap="round"/><path d="M' + x + ' ' + y + ' l22 -30" stroke="#c9a04a" stroke-width="2.6" stroke-linecap="round"/><path d="M' + (x - 2) + ' ' + (y + 3) + ' l3 -5" stroke="#22303c" stroke-width="2.6"/>';
  const TINTA = (x, y) => g(x, y, '<path d="M-10 0 Q-14 -14 -6 -17 H6 Q14 -14 10 0Z" fill="#a8683a" ' + K + '/><ellipse cy="-17" rx="7" ry="2.8" fill="#22303c" ' + K + ' stroke-width="1.6"/>');
  /* casa de inverno do rei, com o braseiro */
  const INVERNO = '<rect width="320" height="200" fill="#8a6a5a"/><path d="M0 34 H320 M0 68 H320 M0 102 H320 M0 136 H320 M50 0 V34 M170 0 V34 M270 0 V34 M110 34 V68 M230 34 V68 M40 68 V102 M160 68 V102 M290 68 V102 M90 102 V136 M220 102 V136" stroke="#74564a" stroke-width="1.8"/><path d="M20 8 H92 V108 Q56 118 20 108Z" fill="#7a3a5a" ' + K + '/><path d="M20 22 H92 M20 96 Q56 106 92 96" stroke="#f4c66a" stroke-width="3" fill="none"/><rect x="232" y="22" width="40" height="46" rx="3" fill="#33405a" ' + K + '/><path d="M232 38 L248 22 M232 54 L264 22 M236 68 L272 32 M252 68 L272 48 M272 38 L256 22 M272 54 L240 22 M268 68 L232 32 M252 68 L232 48" stroke="#a87a48" stroke-width="2.6"/><rect x="232" y="22" width="40" height="46" rx="3" fill="none" ' + K + '/><rect y="152" width="320" height="48" fill="#a9845a"/><path d="M0 152 H320" ' + K + '/>';
  const BRASEIRO = (x, y) => g(x, y, '<circle cy="-34" r="54" fill="#ffb84a" opacity=".22"/><path d="M-20 0 L-12 -22 M20 0 L12 -22 M0 0 V-20" stroke="#22303c" stroke-width="4.6"/><path d="M-26 -36 H26 L18 -20 H-18Z" fill="#7d6a4a" ' + K + '/>' + D.fogo(0, -35, .92) + '<path d="M-22 -40 l13 -7 l5 7 l-12 6Z M8 -44 l13 -3 l3 8 l-13 3Z" fill="#fbf0d4" ' + K + ' stroke-width="1.6"/><path d="M-16 -41 l7 -3 M12 -42 l7 -1.6" stroke="#4a3a28" stroke-width="1.4"/>');
  /* a cisterna cortada ao meio: boca estreita, fundo largo, sem água, só lama */
  const CIST = (y) => '<rect width="320" height="200" fill="#a3835a"/><rect width="320" height="64" fill="#bcdff0"/>' + D.casa(8, 60, 44, 36, '#ead3a2') + D.casa(272, 60, 44, 42, '#f1dcae') + '<rect y="58" width="320" height="8" fill="#cfb67e"/><path d="M0 58 H320" ' + K + '/><g fill="#8f7048" opacity=".7"><ellipse cx="40" cy="98" rx="20" ry="9"/><ellipse cx="76" cy="150" rx="18" ry="9"/><ellipse cx="286" cy="112" rx="20" ry="10"/><ellipse cx="262" cy="172" rx="16" ry="8"/><ellipse cx="22" cy="176" rx="15" ry="8"/></g>' +
    '<path d="M138 56 V80 Q134 96 112 112 Q98 130 102 196 H218 Q222 130 208 112 Q186 96 182 80 V56Z" fill="#4a3a30" ' + K + '/><path d="M138 66 V80 Q134 96 112 112 Q98 130 102 190" stroke="#7a6048" stroke-width="3" fill="none" opacity=".7"/><path d="M103 176 Q116 168 130 175 Q146 182 160 174 Q176 168 190 176 Q204 182 217 174 L218 196 H102Z" fill="#6b4a30" ' + K + '/><path d="M118 185 q8 -4 16 0 M166 187 q8 -4 16 0" stroke="#8a6444" stroke-width="2" fill="none"/>' +
    '<path d="M160 -10 V' + (y - 52) + ' M156 ' + (y - 40) + ' L160 ' + (y - 54) + ' L164 ' + (y - 40) + '" stroke="#22303c" stroke-width="4.6" fill="none"/><path d="M160 -10 V' + (y - 52) + '" stroke="#d9b97a" stroke-width="2.4" stroke-dasharray="4 2.4"/>';
  const TRAPO = (x, y) => '<path d="M' + (x - 13) + ' ' + (y - 34) + ' q5 -6 9 0 l-1 8 l-8 1Z M' + (x + 13) + ' ' + (y - 34) + ' q-5 -6 -9 0 l1 8 l8 1Z" fill="#d9705a" ' + K + ' stroke-width="1.6"/>';
  /* pote de barro comprido, para guardar os documentos (32:14) */
  const POTE = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-15 0 Q-20 -8 -19 -40 Q-18 -52 -11 -54 H11 Q18 -52 19 -40 Q20 -8 15 0Z" fill="#c27c4a" ' + K + '/><path d="M6 -53 H11 Q18 -52 19 -40 Q20 -8 15 0 H7Z" opacity=".13"/><path d="M-19 -40 H19 M-19 -12 H19" stroke="#8a5230" stroke-width="1.8"/><path d="M-7 -52 L-10 -72 L-2 -74 L1 -53Z M2 -53 L6 -70 L13 -68 L8 -52Z" fill="#fbf0d4" ' + K + ' stroke-width="1.8"/><path d="M-6 -62 l5 -1 M5 -61 l5 1" stroke="#a83a3a" stroke-width="2.6"/><ellipse cy="-54" rx="11" ry="3" fill="none" ' + K + ' stroke-width="1.6"/></g>';
  /* depois da queda: fumaça ao longe, muros abertos e o povo a caminho */
  const QUEDA = D.ceu('storm') + D.nuvemEscura(20, 26, .9) + D.nuvemEscura(236, 20, 1) + [92, 150, 204].map((x, i) => D.an('an-fumaca', '<path d="M' + x + ' 96 q-12 -22 6 -42 q14 -18 -4 -46" fill="none" stroke="#4f5560" stroke-width="' + (13 - i) + '" opacity=".5" stroke-linecap="round"/>')).join('') + '<path d="M-10 142 Q60 98 150 94 Q250 92 330 142Z" fill="#8a8060" ' + K + '/><path d="M36 124 V106 H52 V112 H66 V100 H80 V124Z M108 118 V96 H124 V104 H140 V118Z M172 116 V102 H188 V92 H202 V116Z M232 122 V104 H246 V110 H262 V122Z" fill="#a8966c" ' + K + '/><path d="M30 142 V122 H44 V128 H60 V134 H76 V142Z M118 142 V120 H134 V116 H150 V126 H164 V142Z M214 142 V132 H232 V122 H250 V118 H268 V142Z" fill="#b5a274" ' + K + '/>' + D.pedra(92, 142, 8, '#a8966c') + D.pedra(186, 144, 9, '#b5a274') + D.pedra(200, 146, 6, '#a8966c') + D.chao(144, '#a89a74') + '<path d="M150 146 Q210 154 320 160 V186 Q200 176 120 200 H20 Q120 164 150 146Z" fill="#c2b288"/>';
  const TROUXA = (s) => '<g transform="scale(' + s + ')"><path d="M-24 -18 Q-30 -36 -16 -40 L-12 -45 L-8 -39 Q2 -34 -4 -18Z" fill="#b5903a" ' + K + ' stroke-width="1.8"/></g>';
  /* a Babilônia: torre em degraus, porta de tijolo azul, canal e tamareiras */
  const BABILONIA = (ceu) => D.ceu(ceu || 'gold') + '<path d="M196 128 V108 H210 V90 H222 V74 H234 V58 H262 V74 H274 V90 H286 V108 H300 V128Z" fill="#c9985a" ' + K + '/><path d="M196 118 H300 M210 99 H286 M222 82 H274 M234 66 H262" stroke="#a3743c" stroke-width="1.8"/><path d="M242 128 L246 58 H251 L255 128Z" fill="#e0b878" stroke="#22303c" stroke-width="1.6"/><path d="M96 128 V74 H108 V66 H116 V74 H122 V66 H130 V74 H142 V128Z" fill="#2f6aa8" ' + K + '/><path d="M110 128 V100 Q119 88 128 100 V128Z" fill="#3a2a22" ' + K + ' stroke-width="1.8"/><path d="M96 84 H142 M96 94 H108 M130 94 H142" stroke="#f4c66a" stroke-width="2.4"/>' + '<rect y="126" width="320" height="74" fill="#cdb274"/><path d="M0 126 H320" stroke="#22303c" stroke-width="2"/><path d="M0 134 Q80 126 160 134 T320 132 V146 Q240 152 160 146 T0 148Z" fill="#6fb8dc" stroke="#22303c" stroke-width="1.8"/><path d="M40 140 q8 -3 16 0 M150 140 q8 -3 16 0 M250 140 q8 -3 16 0" stroke="#fff" stroke-width="1.8" fill="none"/>' + D.palmeira(24, 136, .92) + D.palmeira(306, 134, .86);
  const COISA = [
    (x) => D.casa(x - 30, 192, 60, 48, '#d9b078') + '<path d="M' + (x - 30) + ' 180 H' + (x + 30) + ' M' + (x - 30) + ' 168 H' + (x + 30) + '" stroke="#b58c54" stroke-width="1.5" opacity=".7"/>',
    (x) => '<path d="M' + (x - 34) + ' 194 L' + (x - 26) + ' 172 H' + (x + 26) + ' L' + (x + 34) + ' 194Z" fill="#8a5f38" ' + K + '/>' + [-20, 0, 20].map((d) => '<path d="M' + (x + d) + ' 190 V164 M' + (x + d) + ' 178 q-9 -2 -9 -9 q8 1 9 9 M' + (x + d) + ' 172 q9 -2 9 -9 q-8 1 -9 9" stroke="#22303c" stroke-width="1.6" fill="#6cb04e"/><circle cx="' + (x + d) + '" cy="162" r="4.4" fill="#e8b23a" ' + K + ' stroke-width="1.5"/>').join(''),
    (x) => g(x - 16, 194, POVO(0, 1.02, 'aponta')) + g(x + 18, 195, POVO(1, .98, 'segura')) + g(x + 2, 197, D.P(0, 0, { c: '#d98a3a', k: 1, h: 0, s: .62, a: 'cima' })),
    (x) => g(x - 13, 194, POVO(2, 1.05, 'ora', false, 1)) + g(x + 16, 196, POVO(3, 1.02, 'ora', true, 1))];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    let erros = 0;
    (async () => {
      erros += await Painel.escolha(el, { arte: JERUSALEM('dawn') + D.raios(236, 40, '#fff', .3) + g(110, 194, JER(1.55, 'ora', false, 0)),
        sub: T('O chamado'), pergunta: T('Deus chamou o jovem Jeremias para falar em seu nome. Ele respondeu: "Não sei falar, sou muito novo!" O que Deus lhe disse?'),
        opcoes: [T('"Não tenha medo, porque eu estou com você"'), T('"Então volte quando crescer"'), T('"Vou chamar alguém mais forte"')], certa: 0, ref: 'Jeremias 1:6-9',
        explica: T('Deus tocou a boca de Jeremias e pôs ali as suas palavras. Quem é novo também pode servir a Deus.') });
      if (!c.vivo()) return;
      const NR = [3, 4, 5][nv];
      await Painel.tocar(el, { sub: T('O livro em rolo'), ref: 'Jeremias 36:2-4', titulo: T('Escreva o rolo'), total: NR,
        texto: T('Jeremias falava, e o seu ajudante Baruque escrevia tudo com pena de junco e tinta. Em hebraico se escreve da direita para a esquerda. Toque nas colunas para escrever.'),
        fim: { titulo: T('O rolo está pronto'), texto: T('Eram avisos sérios, mas com um motivo bom: Deus queria que o povo deixasse a maldade, para poder perdoá-lo.') },
        desenho: (n, feitos) => ({
          fundo: MESA + ROLO + feitos.map((i) => LINHAS(i, NR)).join('') + TINTA(196, 190) + CALAMO(118, 186),
          alvos: Array.from({ length: NR }, (_, i) => ({ i, nome: T('Coluna {n}', { n: i + 1 }), area: [cxR(i, NR) - 120 / NR + 2, 52, 240 / NR - 4, 78], svg: '<rect x="' + (cxR(i, NR) - 120 / NR + 5) + '" y="56" width="' + (240 / NR - 10) + '" height="70" rx="4" fill="#fff8e4" stroke="#c9a04a" stroke-width="2" stroke-dasharray="5 4"/>' })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: INVERNO + BRASEIRO(206, 188) + g(118, 192, D.P(0, 0, { c: '#7a3a6a', b: '#f4c66a', d: true, h: 1, k: 1, r: 1, a: 'aponta', s: 1.6 })) + g(280, 192, D.P(0, 0, { c: '#5a7a6a', b: '#d9c08a', d: true, h: 0, k: 0, a: 'segura', s: 1.4, f: true })),
        sub: T('O rei não quis ouvir'), pergunta: T('O rei Jeoaquim cortou o rolo e jogou os pedaços no fogo. O que Jeremias fez?'),
        opcoes: [T('Escreveu tudo de novo em outro rolo'), T('Desistiu de falar de Deus'), T('Queimou a casa do rei')], certa: 0, ref: 'Jeremias 36:27-32',
        explica: T('Baruque escreveu tudo outra vez, e ainda mais. Dá para queimar um rolo, mas não dá para acabar com a palavra de Deus.') });
      if (!c.vivo()) return;
      const YS = [188, 164, 138, 112];
      await Painel.tocar(el, { sub: T('Um amigo corajoso'), ref: 'Jeremias 38:6-13', titulo: T('Puxe a corda'), total: 4,
        texto: T('Homens zangados desceram Jeremias numa cisterna sem água, cheia de lama. Ebede-Meleque, um homem da Etiópia que servia no palácio, pediu ao rei para salvá-lo. Ele mandou panos velhos, para a corda não machucar. Toque na corda para puxar.'),
        fim: { titulo: T('Salvo!'), texto: T('Jeremias saiu da lama. Mais tarde, Deus mandou dizer a Ebede-Meleque: "Eu vou livrar você, porque você confiou em mim."') },
        desenho: (n) => {
          const y = YS[Math.min(n, 3)], fora = n >= 4;
          return { fundo: fora ? CIST(-30) + g(160, 56, '<path d="M-24 0 H24" stroke="#22303c" stroke-width="4"/>') + g(216, 60, JER(.84, 'abertos')) + g(108, 60, EBEDE(.84, 'cima')) + g(76, 60, POVO(0, .8, 'cima')) + g(256, 60, POVO(2, .8, 'cima', true))
            : CIST(y) + g(160, y, JER(1, 'cima')) + TRAPO(160, y) + (n ? '' : '<path d="M140 190 Q150 180 160 184 Q172 180 180 190 L182 196 H138Z" fill="#6b4a30" ' + K + ' stroke-width="1.8"/>') + g(124, 60, EBEDE(.84, 'aponta')) + g(196, 60, POVO(0, .8, 'aponta', true)) + g(92, 60, POVO(2, .8, 'aponta')) + g(228, 60, POVO(4, .8, 'aponta', true)),
          alvos: fora ? [] : [{ i: n, nome: T('Corda'), area: [138, 2, 44, 88], svg: '<circle cx="160" cy="' + 22 + '" r="13" fill="#ffc83a" ' + K + '/><path d="M160 29 V15 M154 21 L160 15 L166 21" stroke="#22303c" stroke-width="3" fill="none" stroke-linecap="round"/>' }] };
        } });
      if (!c.vivo()) return;
      erros += await Painel.escolha(el, { arte: JERUSALEM('day') + g(92, 194, JER(1.5, 'aponta')) + g(238, 194, BARUQUE(1.45, 'segura', true)) + POTE(166, 194, 1.12),
        sub: T('O campo comprado'), pergunta: T('O exército da Babilônia já cercava a cidade. Mesmo assim, Jeremias comprou um campo e guardou os documentos num pote de barro. Por quê?'),
        opcoes: [T('Porque Deus prometeu que o povo ia voltar'), T('Porque o campo estava cheio de ouro'), T('Porque ele queria se esconder lá')], certa: 0, ref: 'Jeremias 32:9-15',
        explica: T('"Ainda se comprarão casas, campos e vinhas nesta terra." O pote era um sinal de esperança bem no dia mais difícil.') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: QUEDA + g(84, 194, TROUXA(1.15) + POVO(0, 1.15)) + g(124, 190, POVO(1, 1.08, 'segura', false, 1)) + g(154, 192, D.P(0, 0, { c: '#d98a3a', k: 1, h: 0, s: .72 })) + g(196, 186, TROUXA(1) + POVO(2, 1)) + g(236, 182, POVO(3, .95, 'baixo', false, 1)) + g(272, 180, TROUXA(.9) + POVO(4, .9)) + g(30, 196, JER(1.3, 'ora', false)),
        titulo: T('O dia triste'), fala: T('O povo não quis ouvir, e Jerusalém caiu. O templo e os muros foram destruídos, e muita gente foi levada para longe, para a Babilônia. Jeremias chorou pela cidade. Mas o livro de Lamentações, escrito nesse tempo, diz: "As misericórdias do Senhor não têm fim. Elas se renovam a cada manhã."'), ref: 'Lamentações 3:22-23' });
      if (!c.vivo()) return;
      const NOMES = [T('Construir casas'), T('Plantar hortas'), T('Cuidar da família'), T('Orar pela cidade')], bx = (i) => 44 + i * 77;
      await Painel.tocar(el, { sub: T('A carta de Jeremias'), ref: 'Jeremias 29:4-7', titulo: T('Viva a carta'), total: 4,
        texto: T('Jeremias tinha mandado uma carta para quem já estava na Babilônia. Ela dizia como viver longe de casa sem perder a esperança. Toque em cada lugar para ver.'),
        fim: { titulo: T('Deus também estava lá'), texto: T('Eles construíram, plantaram, cuidaram dos filhos e oraram até pela cidade dos inimigos. Deus não tinha esquecido o seu povo.') },
        desenho: (n, feitos) => ({
          fundo: BABILONIA(n >= 4 ? 'dawn' : 'gold') + feitos.map((i) => COISA[i](bx(i))).join(''),
          alvos: NOMES.map((nome, i) => ({ i, nome, area: [bx(i) - 36, 146, 72, 52], svg: '<rect x="' + (bx(i) - 33) + '" y="150" width="66" height="44" rx="10" fill="#fff8e4" opacity=".85" stroke="#22303c" stroke-width="2" stroke-dasharray="5 4"/>' + ['<path d="M-13 9 V-4 L0 -14 L13 -4 V9Z" fill="#d9b078" ' + K + '/>', '<path d="M0 11 V-6 M0 3 q-11 -1 -11 -11 q10 1 11 11 M0 -2 q11 -1 11 -11 q-10 1 -11 11" fill="#6cb04e" ' + K + ' stroke-width="2"/>', '<circle cx="-9" cy="-5" r="5.5" fill="#c98d62" ' + K + '/><circle cx="9" cy="-5" r="5.5" fill="#e8b48a" ' + K + '/><path d="M-17 11 Q-9 -4 -1 11Z M1 11 Q9 -4 17 11Z" fill="#a8683a" ' + K + '/>', D.P(0, 18, { c: '#6b8a5a', b: '#5a3a1c', k: 1, h: 1, d: true, a: 'ora', s: .62, o: 1 })].map((s) => g(bx(i), 173, s))[i] })).filter((a) => !feitos.includes(a.i)) }) });
      if (!c.vivo()) return;
      erros += await Painel.montar(el, { arte: BABILONIA('dawn') + g(86, 194, BARUQUE(1.4, 'segura')) + g(86, 194, '<g transform="scale(1.4)">' + '<rect x="-10" y="-34" width="20" height="16" fill="#fbf0d4" ' + K + ' stroke-width="1.6"/><path d="M7 -30 h-13 M7 -26 h-11 M7 -22 h-13" stroke="#4a3a28" stroke-width="1.3"/><rect x="-14" y="-36" width="5" height="20" rx="2.4" fill="#ead7ac" ' + K + ' stroke-width="1.6"/><rect x="9" y="-36" width="5" height="20" rx="2.4" fill="#ead7ac" ' + K + ' stroke-width="1.6"/></g>') + g(154, 194, POVO(0, 1.25, 'baixo', true)) + g(196, 196, POVO(1, 1.2, 'ora', true)) + g(236, 194, POVO(4, 1.25, 'cima', true)),
        sub: T('Futuro e esperança'), titulo: T('Monte a promessa'), texto: T('Deus disse que, depois de setenta anos, traria o povo de volta. Toque nas partes da carta na ordem certa.'),
        partes: nv === 0 ? [T('Eu sei os planos que tenho para vocês:'), T('planos de paz,'), T('para dar a vocês futuro e esperança.')] : [T('Eu sei os planos que tenho para vocês,'), T('diz o Senhor:'), T('planos de paz'), T('e não de mal,'), T('para dar a vocês futuro e esperança.')] });
      if (!c.vivo()) return;
      const pares = [
        [T('"Vou trazer vocês de volta"'), T('O rei Ciro deixou o povo voltar'), T('Foi exatamente para cumprir a palavra dita por Jeremias.'), 'Esdras 1:1-3'],
        [T('"Vou fazer uma nova aliança"'), T('Jesus a anunciou na última ceia'), T('Jesus pegou o cálice e falou da nova aliança no seu sangue, para perdão dos pecados.'), 'Lucas 22:20'],
        [T('"Um Rei justo virá de Davi"'), T('Jesus nasceu na família de Davi'), T('Jeremias o chamou de Renovo, como um broto novo numa árvore cortada.'), 'Jeremias 23:5-6'],
        [T('"Vocês vão me achar"'), T('Quem busca a Deus de coração o encontra'), T('Esta promessa da carta continua valendo para nós.'), 'Jeremias 29:13']];
      erros += await Painel.ligar(el, { arte: D.ceu('dawn') + D.sol(160, 62, 18) + D.raios(160, 62, '#fff', .3) + D.morros(122, '#d6cf9c', '#a9b56c') + D.chao(150, '#cfb67e') + g(62, 194, JER(1.45, 'aponta')) + POTE(118, 194, .9) + '<path d="M196 194 V168" stroke="#22303c" stroke-width="3"/><path d="M178 194 L182 174 H210 L214 194Z" fill="#8a5a33" ' + K + '/><ellipse cx="196" cy="174" rx="14" ry="4.6" fill="#d9b97a" ' + K + ' stroke-width="1.8"/><path d="M196 174 Q192 150 200 134 M197 158 q-15 0 -17 -13 q15 0 17 13 M198 146 q14 -2 15 -14 q-14 1 -15 14" fill="#6cb04e" ' + K + ' stroke-width="2"/>' + g(262, 194, D.J(0, 0, { s: 1.45, a: 'abertos' })),
        sub: T('Deus cumpre o que diz'), titulo: T('Ligue a promessa ao que aconteceu'), pares: pares.slice(0, [3, 4, 4][nv]) });
      if (!c.vivo()) return;
      if (window.Progresso) { Progresso.personagem('jeremias'); Progresso.lugar('Jerusalém'); }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: D.ceu('dawn') + D.sol(236, 74, 20) + D.raios(236, 74, '#fff', .35) + D.morros(124, '#d6cf9c', '#a9b56c') + D.chao(150, '#cfb67e') + g(96, 194, JER(1.65, 'cima')) + POTE(166, 194, 1.1) + D.arbusto(216, 192, 1, '#7fae52') + D.arbusto(282, 188, 1.2, '#6fa04a'),
        titulo: T('Novas a cada manhã'), texto: T('Jeremias viveu dias muito tristes e continuou confiando. Quando você estiver triste, lembre: a bondade de Deus começa de novo a cada manhã.'),
        verso: T('As misericórdias do Senhor não têm fim; renovam-se a cada manhã. Grande é a tua fidelidade.'), ref: 'Lamentações 3:22-23', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
