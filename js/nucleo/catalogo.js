/* Registro de jogos e atividades: a vitrine, os filtros, o carregamento sob demanda, o passaporte,
   o álbum e as conquistas são montados a partir daqui. Padrão em docs/GAME_ENGINE.md.
   Cada jogo: id (vira atividades#id), nome, desc, cat, idades (p pequenos, c crianças, t jovens e adultos),
   capa (desenho SVG gerado), arquivos (carregados quando o jogo abre), refs, novo (aaaa-mm), destaque. */
var CATALOGO = (function () {
  var d = D;
  /* pedacinhos de desenho para as capas (viewBox 320×200) */
  var R = function (x, y, w, h, c, r, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 6) + '" fill="' + c + '" stroke="#22303c" stroke-width="3"' + (extra || '') + '/>'; };
  var C = function (x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="#22303c" stroke-width="3"/>'; };
  var TX = function (x, y, t, s, c) { return '<text x="' + x + '" y="' + y + '" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="' + s + '" fill="' + (c || '#22303c') + '" text-anchor="middle">' + t + '</text>'; };
  var fundo = function (a, b) { return '<rect width="320" height="200" fill="' + a + '"/><circle cx="40" cy="30" r="70" fill="' + b + '" opacity=".5"/><circle cx="290" cy="190" r="90" fill="' + b + '" opacity=".45"/>'; };
  var estrelinha = function (x, y, r, c) { return d.estrela(x, y, r, c || '#ffc83a'); };

  /* arquivos de dados que quase todo jogo usa (carregados uma vez) */
  var COMUM = ['js/historia.js', 'js/livros.js', 'js/historia-criancas.js', 'js/atividades-dados.js'];

  var JOGOS = [
    { id: 'aventura', nome: 'Aventura no tempo de Jesus', cat: 'aventuras', idades: 'ct', destaque: true, novo: '2026-12',
      desc: 'Ande por Belém, Nazaré, o rio Jordão, o mar da Galileia e Jerusalém. Em cada lugar, um guia conta a história e você enfrenta provas: perguntas, versículos, coisas para juntar e a ordem dos acontecimentos.',
      refs: 'Lucas 2 · Mateus 3 · Lucas 5 · João 6 · Mateus 28', arquivos: ['js/aventura.js'],
      capa: function () { return d.ceu('day') + d.sol(272, 40, 18) + d.morros(112, '#a9d692', '#86bb6c') + d.chao(150, '#e7c27a') + d.casa(30, 166, 54, 44) + d.palmeira(262, 176, 1) + d.estrela(160, 34, 13) + '<path d="M60 200 Q150 150 200 172 T320 160" fill="none" stroke="#f3e2b4" stroke-width="16" stroke-linecap="round"/>' + d.P(150, 188, { c: '#e8503a' }) + d.P(196, 184, { c: '#4f7a9a', b: 1 }); } },
    { id: 'tabuleiro', nome: 'Tabuleiro bíblico', cat: 'familia', idades: 'ct', destaque: true, novo: '2026-12',
      desc: 'De 1 a 4 jogadores no mesmo aparelho. Jogue o dado, ande pelas casas e responda às perguntas da Bíblia. Quem chegar primeiro à Nova Jerusalém vence!',
      refs: 'Apocalipse 21:5', arquivos: ['js/tabuleiro.js'],
      capa: function () { var s = fundo('#7cc36b', '#9fd88a'), cores = ['#fffaf0', '#e8f4ff', '#c9f0b8', '#ffd9cf', '#fff1a8']; for (var i = 0; i < 6; i++) for (var j = 0; j < 3; j++) s += R(40 + i * 40, 40 + j * 40, 34, 34, cores[(i + j * 2) % 5], 7); return s + R(200, 120, 56, 56, '#fff', 12, ' transform="rotate(-12 228 148)"') + C(214, 136, 5, '#22303c') + C(240, 160, 5, '#22303c') + C(118, 70, 12, '#e8503a') + C(158, 110, 12, '#3aa6dd'); } },
    { id: 'quiz', nome: 'Quiz', cat: 'conhecimento', idades: 'ct', destaque: true,
      desc: 'Perguntas ilustradas sobre toda a Bíblia, por tema, com modo contra o relógio.',
      refs: 'Gênesis a Apocalipse', arquivos: ['js/atividades.js'],
      capa: function () { return fundo('#3aa6dd', '#6cc1ef') + C(160, 100, 62, '#fff') + TX(160, 132, '?', 96, '#3aa6dd') + estrelinha(60, 50, 14) + estrelinha(262, 150, 18); } },
    { id: 'quem', nome: 'Quem sou eu?', cat: 'conhecimento', idades: 'ct',
      desc: 'Leia as dicas e descubra o personagem da Bíblia. Quanto menos dicas, mais pontos!', arquivos: ['js/jogos2.js'],
      capa: function () { return fundo('#8b5aa8', '#a97cc4') + d.P(160, 192, { c: '#f4c66a', b: 1, s: 1.5 }) + C(160, 48, 30, '#fff') + TX(160, 64, '?', 46, '#8b5aa8'); } },
    { id: 'versiculo', nome: 'Complete o versículo', cat: 'conhecimento', idades: 'ct',
      desc: 'Escolha a palavra que falta nos versículos mais conhecidos da Bíblia.', arquivos: ['js/jogos2.js'],
      capa: function () { return fundo('#f4c66a', '#ffe09a') + d.rolo(160, 150, 2.2) + R(90, 60, 140, 22, '#fff', 8) + R(90, 92, 60, 22, '#fff', 8) + R(158, 92, 72, 22, '#ffc83a', 8); } },
    { id: 'livros', nome: 'Livros da Bíblia', cat: 'conhecimento', idades: 'ct',
      desc: 'Aprenda os 66 livros: em qual Testamento estão e em que ordem aparecem.', arquivos: ['js/jogos2.js'],
      capa: function () { var s = fundo('#e8f4ff', '#bfe0f7'), c = ['#3aa6dd', '#e8503a', '#7cc36b', '#ffc83a', '#8b5aa8', '#f08a3a', '#3aa6dd', '#c94f7c']; for (var i = 0; i < 8; i++) s += R(56 + i * 27, 50 + (i % 3) * 10, 22, 120 - (i % 3) * 10, c[i], 4); return s + R(40, 170, 240, 12, '#a66a3a', 4); } },
    { id: 'baloes', nome: 'Salve os balões', cat: 'raciocinio', idades: 'ct',
      desc: 'Descubra a palavra bíblica pela dica. Cada letra errada estoura um balão!', arquivos: ['js/jogos2.js'],
      capa: function () { var s = d.ceu('day') + d.nuvem(60, 50, .8) + d.nuvem(250, 40, .7), c = ['#e8503a', '#ffc83a', '#3aa6dd', '#7cc36b', '#8b5aa8']; for (var i = 0; i < 5; i++) { var x = 80 + i * 40, y = 70 + (i % 2) * 18; s += '<path d="M' + x + ' ' + (y + 26) + ' Q' + (x - 6) + ' ' + (y + 60) + ' 160 170" fill="none" stroke="#22303c" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="19" ry="24" fill="' + c[i] + '" stroke="#22303c" stroke-width="3"/>'; } return s + d.chao(170, '#9fd08a'); } },
    { id: 'vf', nome: 'Verdadeiro ou falso', cat: 'conhecimento', idades: 'pct',
      desc: 'Leia a frase sobre a Bíblia e diga se ela é verdadeira ou falsa.', arquivos: ['js/jogos3.js'],
      capa: function () { return fundo('#ffe9c2', '#ffd58a') + R(54, 40, 96, 120, '#7cc36b', 16) + R(170, 40, 96, 120, '#e8503a', 16) + '<path d="M78 100l18 18 32-36" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M196 74l44 52M240 74l-44 52" stroke="#fff" stroke-width="12" stroke-linecap="round"/>'; } },
    { id: 'pares', nome: 'Ligue os pares', cat: 'raciocinio', idades: 'ct',
      desc: 'Cada personagem da Bíblia combina com uma coisa da sua história. Ligue os dois!', arquivos: ['js/jogos3.js'],
      capa: function () { return fundo('#fff3c4', '#ffe48a') + d.P(78, 180, { c: '#4f7a9a', b: 1, s: 1.35 }) + d.barco(236, 150, 1) + '<path d="M104 110 C150 60 180 150 212 110" fill="none" stroke="#e8503a" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round"/>' + C(104, 110, 8, '#ffc83a') + C(212, 110, 8, '#ffc83a'); } },
    { id: 'quebra', nome: 'Quebra-cabeça', cat: 'raciocinio', idades: 'pct',
      desc: 'Monte os desenhos da história da Bíblia trocando as peças de lugar.', arquivos: ['js/jogos3.js'],
      capa: function () { return d.ceu('day') + d.morros(110, '#a9d692', '#86bb6c') + d.arcoiris(160, 150, 90) + d.barco(160, 150, 1.2) + '<path d="M106 0v200M213 0v200M0 66h320M0 133h320" stroke="#fff" stroke-width="5" stroke-dasharray="40 10"/>' + R(220, 140, 64, 52, '#ffc83a', 8, ' transform="rotate(10 252 166)"'); } },
    { id: 'cruzadinha', nome: 'Cruzadinha', cat: 'raciocinio', idades: 'ct',
      desc: 'Toque numa casinha ou numa dica e escreva. As respostas não têm acento. Toque de novo na mesma casinha para mudar entre horizontal e vertical.', arquivos: ['js/atividades.js'],
      capa: function () { var s = fundo('#e8f4ff', '#bfe0f7'), l = 'AMOR'; for (var i = 0; i < 4; i++) s += R(100 + i * 32, 70, 30, 30, '#fff', 4) + TX(115 + i * 32, 94, l[i], 22); var v = 'FE'; for (var k = 0; k < 2; k++) s += R(164, 102 + k * 32, 30, 30, '#fff', 4) + TX(179, 126 + k * 32, v[k], 22); return s + R(100, 38, 30, 30, '#ffc83a', 4); } },
    { id: 'memoria', nome: 'Memória', cat: 'raciocinio', idades: 'pct',
      desc: 'Vire duas cartas por vez e encontre as cenas iguais da Bíblia.', arquivos: ['js/colorir-dados.js', 'js/jogos.js'],
      capa: function () { var s = fundo('#ffc83a', '#ffe08a'); for (var i = 0; i < 4; i++) s += R(42 + i * 62, 50, 52, 100, i === 1 ? '#fff' : '#3aa6dd', 10, i === 2 ? ' transform="rotate(6 ' + (68 + i * 62) + ' 100)"' : ''); return s + estrelinha(130, 100, 22) + estrelinha(68, 100, 10, '#fff') + estrelinha(254, 100, 10, '#fff'); } },
    { id: 'caca', nome: 'Caça-palavras', cat: 'raciocinio', idades: 'ct',
      desc: 'Encontre as palavras escondidas no meio das letras, na horizontal, na vertical e na diagonal.', arquivos: ['js/colorir-dados.js', 'js/jogos.js'],
      capa: function () { var s = fundo('#fffaf0', '#f3e6c8'), L = 'JESUSAPAZLUZFEDEUSVIDA'; for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++) s += TX(60 + i * 36, 56 + j * 34, L[(i + j * 5) % L.length], 26); return s + R(42, 32, 180, 32, 'none', 16, ' style="fill:#ffc83a;fill-opacity:.35"') + C(236, 132, 30, '#fff') + '<path d="M258 154l30 30" stroke="#22303c" stroke-width="12" stroke-linecap="round"/>'; } },
    { id: 'ordem', nome: 'Ordem da história', cat: 'raciocinio', idades: 'ct',
      desc: 'O que aconteceu primeiro? Monte a linha do tempo da Bíblia.', arquivos: ['js/colorir-dados.js', 'js/jogos.js'],
      capa: function () { return fundo('#e7f6df', '#c9eab8') + '<path d="M30 130h260" stroke="#22303c" stroke-width="6" stroke-linecap="round"/>' + C(70, 130, 20, '#e8503a') + TX(70, 138, '1', 22, '#fff') + C(160, 130, 20, '#ffc83a') + TX(160, 138, '2', 22) + C(250, 130, 20, '#3aa6dd') + TX(250, 138, '3', 22, '#fff') + d.arvore(70, 100, .7) + d.barco(160, 98, .6) + d.estrela(250, 76, 14); } },
    { id: 'colorir', nome: 'Colorir', cat: 'criar', idades: 'pc', destaque: true,
      desc: 'São 15 desenhos: escolha um, pinte na tela, salve a imagem ou imprima para colorir com lápis.', arquivos: ['js/colorir-dados.js', 'js/jogos.js'],
      capa: function () { return fundo('#fff', '#ffe9c2') + '<path d="M160 30a74 74 0 1 0 0 148c12 0 16-8 13-16-4-11 3-20 14-20h24a26 26 0 0 0 26-26C237 70 204 30 160 30z" fill="#fff" stroke="#22303c" stroke-width="4"/>' + C(118, 80, 13, '#e8503a') + C(160, 62, 13, '#ffc83a') + C(202, 82, 13, '#3aa6dd') + C(112, 124, 13, '#7cc36b') + '<path d="M246 168l40-60" stroke="#a66a3a" stroke-width="12" stroke-linecap="round"/><path d="M240 178l8-12" stroke="#8b5aa8" stroke-width="14" stroke-linecap="round"/>'; } },
    { id: 'montar', nome: 'Monte o versículo', cat: 'conhecimento', idades: 'ct',
      desc: 'Coloque as peças na ordem certa e monte os versículos mais conhecidos da Bíblia.', arquivos: ['js/jogos4.js'],
      capa: function () { return fundo('#3aa6dd', '#6cc1ef') + R(40, 50, 100, 34, '#fff', 12) + R(150, 50, 130, 34, '#ffc83a', 12) + R(70, 100, 120, 34, '#fff', 12) + R(120, 150, 110, 34, '#7cc36b', 12, ' transform="rotate(-6 175 167)"'); } },
    { id: 'labirinto', nome: 'Labirinto', cat: 'raciocinio', idades: 'pct',
      desc: 'Uma ovelhinha se perdeu! Ajude-a a achar o caminho de volta para casa, como o bom pastor que vai atrás de cada uma.', arquivos: ['js/jogos4.js'],
      refs: 'Lucas 15:4',
      capa: function () { return fundo('#fff3a0', '#ffe060') + '<path d="M40 30h240v140H40zM80 30v100h60M200 170v-90h-60v40M240 30v60h40M120 70h40" fill="none" stroke="#22303c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' + d.ovelha(60, 62, .5) + d.casa(244, 160, 36, 30); } },
    { id: 'relampago', nome: 'Desafio relâmpago', cat: 'conhecimento', idades: 'ct',
      desc: 'Verdadeiro ou falso contra o relógio: quantas frases você consegue acertar?', arquivos: ['js/jogos4.js'],
      capa: function () { return fundo('#22303c', '#3b4f63') + '<path d="M180 16 L104 112 H152 L136 186 L220 80 H170Z" fill="#ffc83a" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>' + C(64, 60, 26, '#fff') + '<path d="M64 60V44M64 60l12 8" stroke="#22303c" stroke-width="4" stroke-linecap="round"/>'; } },
    { id: 'leituras', nome: 'Leituras', cat: 'leitura', idades: 'pct',
      desc: 'Planos para ler a Bíblia um pouco por dia e textos curtos para refletir.', arquivos: ['js/leituras-dados.js', 'js/leituras.js'],
      capa: function () { return fundo('#f3e6c8', '#e7d2a2') + '<path d="M40 60 Q100 44 160 70 Q220 44 280 60 V170 Q220 154 160 180 Q100 154 40 170Z" fill="#fff" stroke="#22303c" stroke-width="4" stroke-linejoin="round"/><path d="M160 70V180" stroke="#22303c" stroke-width="3"/><path d="M62 86h70M62 104h60M62 122h70M188 86h70M188 104h56M188 122h66" stroke="#9fc7e0" stroke-width="5" stroke-linecap="round"/>' + d.fogo(272, 44, .6); } },
    /* ---------- Fase 2: jogos novos, um arquivo cada (js/jogos/) ---------- */
    { id: 'sete-dias', nome: 'Sete dias da criação', cat: 'conhecimento', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Descubra o que Deus criou em cada dia, da luz até o descanso do sétimo dia.', refs: 'Gênesis 1–2', arquivo: 'js/jogos/sete-dias.js',
      capa: function () { return d.ceu('day') + '<rect width="106" height="200" fill="#1b2340"/><circle cx="53" cy="80" r="26" fill="#fff8dc" stroke="#ffc83a" stroke-width="5"/>' + d.mar(150, '#3a9bd8') + d.arvore(180, 150, .9, true) + d.pomba(250, 60, .7) + d.peixe(240, 178, 1, '#f08a3a') + TX(53, 160, '1–7', 34, '#fff'); } },
    { id: 'detetive', nome: 'Detetive bíblico', cat: 'raciocinio', idades: 'ct', novo: '2026-12',
      desc: 'Abra as pistas uma de cada vez e descubra quem é. Com menos pistas, você ganha mais pontos!', refs: 'Gênesis a Marcos', arquivo: 'js/jogos/detetive.js',
      capa: function () { return fundo('#3b3170', '#4b3f8a') + R(60, 46, 130, 110, '#f3e6c8', 10) + R(78, 70, 80, 10, '#c9b48a', 5) + R(78, 92, 96, 10, '#c9b48a', 5) + R(78, 114, 60, 10, '#c9b48a', 5) + '<circle cx="210" cy="118" r="36" fill="#bfe6ff" fill-opacity=".8" stroke="#22303c" stroke-width="8"/><path d="M236 144 L272 180" stroke="#22303c" stroke-width="14" stroke-linecap="round"/>' + TX(210, 132, '?', 40, '#3b3170'); } },
    { id: 'quem-disse', nome: 'Quem disse isso?', cat: 'conhecimento', idades: 'ct', novo: '2026-12',
      desc: 'Frases famosas da Bíblia: descubra quem falou cada uma.', refs: 'Gênesis a Filipenses', arquivo: 'js/jogos/quem-disse.js',
      capa: function () { return fundo('#e8503a', '#f07a62') + '<path d="M50 40 H270 Q286 40 286 56 V120 Q286 136 270 136 H130 L96 166 L104 136 H50 Q34 136 34 120 V56 Q34 40 50 40Z" fill="#fff" stroke="#22303c" stroke-width="4"/>' + TX(160, 108, '“ ? ”', 52, '#e8503a'); } },
    { id: 'ovelha-perdida', nome: 'Encontre a ovelha perdida', cat: 'raciocinio', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Uma ovelhinha se perdeu! Procure por ela no pasto, entre as pedras, perto do rio e de noite.', refs: 'Lucas 15:3-7', arquivo: 'js/jogos/ovelha-perdida.js', motores: ['js/nucleo/cena-busca.js'],
      capa: function () { return d.ceu('day') + d.morros(100, '#a9d692', '#86bb6c') + d.chao(130, '#8cc56b') + d.ovelha(200, 168, 1.3) + d.arbusto(232, 178, 1.3) + '<circle cx="110" cy="100" r="34" fill="#bfe6ff" fill-opacity=".5" stroke="#22303c" stroke-width="7"/><path d="M134 124 L166 156" stroke="#22303c" stroke-width="12" stroke-linecap="round"/>'; } },
    { id: 'pesca', nome: 'Pesca milagrosa', cat: 'agilidade', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Pedro não pegou nada a noite toda. Agora, obedecendo a Jesus, mova a rede e pegue o máximo de peixes!', refs: 'Lucas 5:1-11', arquivo: 'js/jogos/pesca.js', motores: ['js/nucleo/arcade.js'],
      capa: function () { return d.ceu('day') + d.mar(90, '#2f86c6') + '<rect y="100" width="320" height="100" fill="#1f6fae" opacity=".35"/>' + d.barco(150, 96, 1.1, true) + '<path d="M120 140 Q160 190 200 140Z" fill="#fff" fill-opacity=".35" stroke="#f3e6c8" stroke-width="3"/>' + d.peixe(80, 160, 1.1, '#f08a3a') + d.peixe(240, 150, 1.2, '#ffd23a', true) + d.peixe(160, 176, 1, '#e8503a'); } },
    { id: 'missao-noe', nome: 'A missão de Noé', cat: 'aventuras', idades: 'pct', novo: '2026-12', destaque: true,
      desc: 'Construa a arca peça por peça, ande pelo mapa levando os animais de dois em dois e a comida, e veja a promessa do arco-íris.', refs: 'Gênesis 6–9', arquivo: 'js/jogos/missao-noe.js', motores: ['js/nucleo/construir.js', 'js/nucleo/mundo.js'],
      capa: function () { var k = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round"'; return d.ceu('day') + d.arcoiris(160, 150, 130) + d.mar(140, '#3a9bd8') + '<path d="M40 112 Q160 94 280 112 V118 H40Z" fill="#7d5130" ' + k + '/><rect x="46" y="116" width="228" height="8" fill="#1b130d" ' + k + '/><path d="M46 124 H274 Q286 124 284 134 L280 160 H40 L36 134 Q34 124 46 124Z" fill="#3a2a1e" ' + k + '/><path d="M38 136 H283 M39 148 H282" stroke="#8a6440" stroke-width="3"/><rect x="198" y="128" width="21" height="28" fill="#8a5a32" ' + k + '/>' + d.pomba(262, 50, .7, true); } },
    { id: 'armadura', nome: 'Armadura de Deus', cat: 'criar', idades: 'pct', novo: '2026-12',
      desc: 'Vista o soldado com o cinto da verdade, o escudo da fé, a espada do Espírito e as outras peças, e aprenda o que cada uma significa.', refs: 'Efésios 6:10-18', arquivo: 'js/jogos/armadura.js', motores: ['js/nucleo/construir.js'],
      capa: function () { return fundo('#3aa6dd', '#6cc1ef') + '<ellipse cx="120" cy="112" rx="44" ry="58" fill="#e8f4ff" stroke="#22303c" stroke-width="4"/><path d="M120 62 V162 M88 104 H152" stroke="#e8503a" stroke-width="10" stroke-linecap="round"/><path d="M196 166 L250 54" stroke="#c7ced6" stroke-width="12" stroke-linecap="round"/><path d="M196 166 L250 54" stroke="#22303c" stroke-width="2"/><path d="M182 150 L214 166" stroke="#a66a3a" stroke-width="9" stroke-linecap="round"/>'; } },
    { id: 'paes-peixes', nome: 'Cinco pães e dois peixes', cat: 'agilidade', idades: 'pct', novo: '2026-12',
      desc: 'Um menino entregou o seu lanche, e Jesus o multiplicou! Pegue com o cesto os pães e os peixes para alimentar o povo.', refs: 'João 6:1-14', arquivo: 'js/jogos/paes-peixes.js', motores: ['js/nucleo/arcade.js'],
      capa: function () { return fundo('#f4c66a', '#ffe09a') + d.cesto(160, 176, 1.6, true) + '<ellipse cx="90" cy="70" rx="26" ry="15" fill="#e3a857" stroke="#22303c" stroke-width="3"/><ellipse cx="230" cy="60" rx="26" ry="15" fill="#e3a857" stroke="#22303c" stroke-width="3"/>' + d.peixe(160, 50, 1.4, '#7cc6f2') + d.peixe(120, 116, 1.1, '#7cc6f2', true); } },
    { id: 'diferencas', nome: 'Encontre as diferenças', cat: 'raciocinio', idades: 'pct', novo: '2026-12',
      desc: 'Duas cenas da Bíblia quase iguais. Você consegue achar todas as diferenças?', refs: 'Marcos 4 · Lucas 2 · Gênesis 2', arquivo: 'js/jogos/diferencas.js', motores: ['js/nucleo/cena-busca.js'],
      capa: function () { return '<rect width="320" height="200" fill="#8b5aa8"/>' + R(16, 30, 138, 140, '#bfe6ff', 12) + R(166, 30, 138, 140, '#bfe6ff', 12) + d.sol(60, 70, 16) + d.peixe(100, 140, 1, '#f08a3a') + d.peixe(250, 140, 1, '#7cc6f2') + '<circle cx="250" cy="140" r="22" fill="none" stroke="#2fbf4a" stroke-width="5"/>'; } },
    { id: 'frutos', nome: 'Frutos do Espírito', cat: 'agilidade', idades: 'pct', novo: '2026-12',
      desc: 'Colha os nove frutos do Espírito, fuja do que não é fruto dele e descubra cada fruto no dia a dia.', refs: 'Gálatas 5:22-23', arquivo: 'js/jogos/frutos.js', motores: ['js/nucleo/arcade.js'],
      capa: function () { return d.ceu('day') + d.chao(150, '#9fcf7a') + d.arvore(160, 196, 2.4, true) + d.cesto(70, 186, 1, true) + TX(250, 186, '9', 40, '#fff'); } },
  ];
  /* jogos novos: núcleo dos jogos + motores que usam + o arquivo do jogo */
  JOGOS.forEach(function (j) {
    j.carregar = j.arquivo ? COMUM.concat(['js/nucleo/jogos.js', 'js/nucleo/painel.js'], j.motores || [], [j.arquivo]) : COMUM.concat(j.arquivos);
  });
  return JOGOS;
})();

/* categorias da vitrine, na ordem em que aparecem */
var CATEGORIAS = [
  ['aventuras', 'Aventuras', '#e8503a'],
  ['conhecimento', 'Conhecimento bíblico', '#3aa6dd'],
  ['raciocinio', 'Raciocínio e quebra-cabeças', '#8b5aa8'],
  ['agilidade', 'Agilidade', '#2f86c6'],
  ['criar', 'Criatividade', '#f08a3a'],
  ['familia', 'Família e EBD', '#3b8a3b'],
  ['leitura', 'Leitura e reflexão', '#a66a3a']
];

/* nomes dos personagens do álbum (as fichas completas e o passaporte ficam em js/nucleo/meu-progresso.js) */
var ALBUM = [['jose', 'José'], ['joao-batista', 'João Batista'], ['pedro', 'Pedro'], ['menino', 'O menino do lanche'], ['maria-madalena', 'Maria Madalena'], ['noe', 'Noé'], ['jesus', 'Jesus']]
  .map(function (a) { return { id: a[0], nome: a[1] }; });

/* conquistas: id, nome, como ganhar, ícone, teste (recebe o progresso) */
var CONQUISTAS = [
  ['primeiros-passos', 'Primeiros passos', 'Termine uma atividade.', '👣', function (p) { return p.feitos() >= 1; }],
  ['explorador-biblico', 'Explorador bíblico', 'Termine 5 atividades diferentes.', '🧭', function (p) { return p.feitos() >= 5; }],
  ['guardiao-da-palavra', 'Guardião da Palavra', 'Termine Monte o versículo e Complete o versículo.', '📜', function (p) { return p.fez('montar') && p.fez('versiculo'); }],
  ['bom-pastor', 'Bom pastor', 'Leve a ovelhinha para casa no Labirinto.', '🐑', function (p) { return p.fez('labirinto'); }],
  ['mestre-dos-enigmas', 'Mestre dos enigmas', 'Termine o Quebra-cabeça, a Cruzadinha e o Caça-palavras.', '🧩', function (p) { return p.fez('quebra') && p.fez('cruzadinha') && p.fez('caca'); }],
  ['artista-biblico', 'Artista bíblico', 'Salve ou imprima um desenho pintado.', '🎨', function (p) { return p.fez('colorir'); }],
  ['mensageiro-da-paz', 'Mensageiro da paz', 'Complete a Aventura no tempo de Jesus, até o túmulo vazio.', '🕊️', function (p) { return p.temPersonagem('jesus'); }],
  ['viajante-biblico', 'Viajante bíblico', 'Carimbe 6 lugares no passaporte.', '🗺️', function (p) { return p.lugares() >= 6; }],
  ['conhecedor-das-escrituras', 'Conhecedor das Escrituras', 'Ganhe 3 estrelas no Quiz.', '📖', function (p) { return p.estrelas('quiz') >= 3; }],
  ['familia-reunida', 'Família reunida', 'Termine uma partida do Tabuleiro bíblico.', '🎲', function (p) { return p.fez('tabuleiro'); }],
  ['amigo-dos-animais', 'Amigo dos animais', 'Leve todos os animais para a arca na Missão de Noé.', '🦁', function (p) { return p.marcou('animais-na-arca'); }],
  ['construtor-da-arca', 'Construtor da arca', 'Construa a arca na Missão de Noé.', '🚢', function (p) { return p.marcou('arca-construida'); }],
  ['soldado-da-fe', 'Soldado da fé', 'Vista toda a armadura de Deus.', '🛡️', function (p) { return p.fez('armadura'); }],
  ['conhecedor-das-parabolas', 'Conhecedor das parábolas', 'Em breve, nas Parábolas de Jesus.', '🌱', null],
  ['grande-explorador', 'Grande explorador', 'Termine todas as atividades.', '🏆', function (p) { return p.feitos() >= CATALOGO.length; }]
];

/* níveis do explorador (o XP vem de terminar atividades; nada é comprado) */
var NIVEIS = ['Iniciante', 'Aprendiz', 'Explorador', 'Peregrino', 'Discípulo', 'Mensageiro', 'Sábio', 'Mestre da Palavra'];
