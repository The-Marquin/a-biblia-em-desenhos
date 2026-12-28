/* Núcleo: mapa das terras da Bíblia (E16), que também é a tela do passaporte.
   Os lugares ficam na posição real (longitude e latitude), num desenho simples feito por código.
   Duas vistas: o mapa inteiro e a Terra de Israel de perto (onde os lugares ficam muito juntos).
   Uso: Mapa.montar(el). A Jornada (Fase 5, parte 3) usa o mesmo mapa. */
var Mapa = (function () {
  var T = BD.T, esc = BD.esc;
  var ref = function (r) { return window.I18N && I18N.ref ? I18N.ref(r) : r; };

  var VISTAS = {
    mundo: { lon: [11, 49], lat: [24, 43.5], fonte: 19, r: 12, ex: .55 },
    israel: { lon: [33.7, 36.9], lat: [30.45, 33.65], fonte: 32, r: 21, ex: .7 }
  };
  Object.keys(VISTAS).forEach(function (k) {
    var v = VISTAS[k], meio = (v.lat[0] + v.lat[1]) / 2;
    v.w = 1000; v.kx = v.w / (v.lon[1] - v.lon[0]); v.ky = v.kx / Math.cos(meio * Math.PI / 180);
    v.h = Math.round((v.lat[1] - v.lat[0]) * v.ky);
  });
  var r1 = function (n) { return Math.round(n * 10) / 10; };
  function xy(v, p) { return [r1((p[0] - v.lon[0]) * v.kx), r1((v.lat[1] - p[1]) * v.ky)]; }
  /* linha suave que passa pelos pontos (Catmull-Rom) */
  function suave(v, pts, fechar) {
    var q = pts.map(function (p) { return xy(v, p); }), n = q.length, d = 'M' + q[0].join(' ');
    var g = function (i) { return fechar ? q[(i + n) % n] : q[Math.max(0, Math.min(n - 1, i))]; };
    for (var i = 0; i < (fechar ? n : n - 1); i++) {
      var a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += 'C' + r1(b[0] + (c[0] - a[0]) / 6) + ' ' + r1(b[1] + (c[1] - a[1]) / 6) + ' ' + r1(c[0] - (e[0] - b[0]) / 6) + ' ' + r1(c[1] - (e[1] - b[1]) / 6) + ' ' + c.join(' ');
    }
    return d + (fechar ? 'Z' : '');
  }

  /* ---------- geografia (longitude, latitude), contornos aproximados ---------- */
  var MARES = [
    /* Mar Grande (Mediterrâneo), da Itália à Líbia */
    [[10, 42.6], [11, 42.45], [12.3, 41.7], [13, 41.2], [14.2, 40.8], [15, 40.2], [15.7, 39.9], [16.1, 38.9], [15.65, 38], [16.1, 38], [16.6, 38.4], [17.1, 39], [17.2, 39.4], [16.5, 39.8], [17, 40.5], [17.9, 40.3], [18.5, 40.1], [18.5, 40.4], [17.9, 40.7], [16.9, 41.2], [15.9, 41.6], [16.1, 41.9], [15.2, 41.9], [14, 42.6], [13.6, 43.5], [12.3, 44.5], [12.4, 45.4], [13.6, 45.7],
      [14.4, 45.3], [15.2, 44.3], [16.4, 43.5], [18.1, 42.6], [19.4, 41.8], [19.4, 40.4], [20, 39.6], [20.7, 38.8], [21.1, 38.35], [22, 38.35], [22.9, 38], [22.4, 38.1], [21.8, 38.2], [21.4, 38.1], [21.3, 37.7], [21.6, 37], [21.7, 36.8], [22.4, 36.4], [22.5, 36.8], [23, 36.5], [23.2, 37.2], [22.8, 37.5], [23, 37.9], [23.4, 37.95], [23.6, 37.9], [24, 37.65], [24.05, 38.2], [23.6, 38.6], [22.9, 39], [22.9, 40.4], [23.8, 40.3], [24.4, 40.9], [26, 40.8], [26.2, 40.1],
      [26.7, 39.4], [26.8, 38.5], [27.3, 37.9], [27.3, 37], [28, 36.6], [29.1, 36.6], [30.6, 36.8], [32, 36.5], [33.5, 36.2], [34.6, 36.8], [35.9, 36.85], [36.2, 36.6], [35.9, 36.3], [35.8, 35.9], [35.9, 35.2], [35.9, 34.4], [35.5, 33.9], [35.37, 33.56], [35.2, 33.27], [35.1, 33], [35.07, 32.85], [34.96, 32.83], [34.9, 32.5], [34.75, 32.06], [34.55, 31.67], [34.45, 31.52], [34.2, 31.3], [33.6, 31.15], [32.6, 31.1], [32.3, 31.27],
      [31, 31.6], [30.3, 31.4], [29.9, 31.2], [29, 30.9], [27.2, 31.4], [25.2, 31.6], [23, 32.6], [21.5, 32.9], [20.1, 32.1], [19.5, 30.4], [18.5, 30.5], [15.9, 31.6], [15.2, 32.3], [13.2, 32.9], [11.2, 33.3], [10.8, 34.7], [11.06, 35.5], [10.83, 35.77], [10.6, 36.4], [11.04, 37.08], [10, 37.3]],
    /* mar Negro (só a parte de baixo) e mar de Mármara */
    [[27.5, 44], [28, 41.6], [29.1, 41.2], [31, 41.1], [33, 42], [35, 42.1], [36.3, 41.3], [38, 40.9], [40, 41], [41.6, 41.6], [42, 44]],
    [[26.7, 40.4], [27.5, 40.9], [29, 41], [29.9, 40.7], [29, 40.4], [27.3, 40.3]],
    /* mar Vermelho, golfo de Suez e golfo de Ácaba */
    [[32.55, 29.97], [32.7, 29], [33.3, 28.2], [33.8, 27.6], [33.9, 26.9], [34.3, 26.1], [35, 24.9], [35.5, 23.5], [37.8, 23.5], [37.3, 25], [36.5, 26], [35.8, 27], [35.2, 28], [34.8, 28.6], [35, 29.4], [34.9, 29.5], [34.6, 28.6], [34.4, 28], [34.25, 27.75], [33.6, 28.3], [33.2, 29], [32.6, 29.9]],
    /* golfo Pérsico */
    [[47.9, 29.9], [48.6, 29.95], [50, 29.6], [50, 27.5], [48.5, 28.4], [47.9, 29.3]],
    /* mar Morto e mar da Galileia */
    [[35.48, 31.78], [35.58, 31.76], [35.6, 31.4], [35.52, 31.1], [35.42, 31.1], [35.38, 31.4]],
    [[35.52, 32.88], [35.62, 32.89], [35.65, 32.8], [35.62, 32.71], [35.57, 32.71], [35.52, 32.8]]
  ];
  var ILHAS = [
    [[12.4, 37.8], [13.3, 38.2], [14, 38], [15.1, 38.2], [15.65, 38.26], [15.3, 37.5], [15.1, 37], [15.1, 36.65], [14.3, 36.8], [13.2, 37.3], [12.4, 37.6]],
    [[23.5, 35.5], [24.2, 35.6], [25, 35.4], [26.3, 35.3], [26.1, 35], [25, 35], [24.4, 35.2], [23.6, 35.2]],
    [[32.3, 34.8], [32.6, 35.2], [33, 35.35], [34.6, 35.7], [34, 35.1], [33.9, 34.95], [33, 34.6], [32.4, 34.7]],
    [[14.3, 35.95], [14.45, 36.02], [14.6, 35.88], [14.45, 35.8]],
    [[26.1, 39.35], [26.6, 39.3], [26.4, 39.0]], [[25.9, 38.55], [26.15, 38.4], [25.95, 38.2]], [[26.6, 37.8], [27.0, 37.75], [26.7, 37.65]], [[27.7, 36.4], [28.2, 36.45], [27.9, 36.1]]
  ];
  var RIOS = [
    [[31, 31.5], [31.2, 30.1], [31.3, 29], [30.8, 28], [31.2, 27.2], [32.6, 26], [32.9, 25.2], [32.9, 23.5]],
    [[30.4, 31.4], [30.8, 30.7], [31.2, 30.1]], [[31.8, 31.35], [31.5, 30.6], [31.2, 30.1]],
    [[35.6, 33.25], [35.6, 32.89]], [[35.57, 32.71], [35.58, 32.4], [35.54, 32.1], [35.56, 31.78]],
    [[38.5, 39.7], [38.3, 38.5], [38, 37], [38.3, 36], [39.5, 35.9], [40.5, 35], [41.4, 34.4], [42.4, 34], [43.3, 33.3], [44.3, 32.5], [45.5, 31.7], [46.1, 31], [47.4, 31], [48, 30.5], [48.3, 29.95]],
    [[40, 38.3], [41, 37.6], [42.5, 37], [43.15, 36.36], [43.3, 35.4], [44, 34], [44.4, 33.3], [45.5, 32.5], [46.8, 31.3], [47.4, 31]]
  ];
  var MONTES = [[44.3, 39.85, 1.4], [33.97, 28.62, 1], [33.5, 39.2], [36.5, 39.6], [31, 38.5], [38.2, 38.6], [46, 34.2], [47.4, 32.6], [36.1, 34.25], [21.6, 39.9], [16.2, 40.6], [35.1, 31.1, .6], [35.25, 32.3, .6]];

  /* caminhos das viagens */
  var ROTAS = [
    { id: 'abraao', nome: 'Caminho de Abraão', cor: '#c98a1a', pts: [[46.1, 30.96], [45, 32], [44, 33.2], [42, 34.5], [40.2, 35.6], [39.03, 36.87], [37.6, 35.6], [36.3, 33.51], [35.6, 32.7], [35.28, 32.21], [35.22, 31.93], [35.1, 31.53]] },
    { id: 'exodo', nome: 'Saída do Egito', cor: '#c0392b', pts: [[31.85, 30.7], [32.35, 30.4], [32.55, 29.95], [32.9, 29.4], [33.4, 28.9], [33.97, 28.54], [34.3, 29.5], [34.4, 30.65], [35.1, 30.6], [35.62, 30.9], [35.72, 31.77], [35.44, 31.87]] },
    { id: 'paulo', nome: 'Viagens de Paulo', cor: '#2a6fb0', pts: [[36.16, 36.2], [34.9, 36.92], [32.5, 37.87], [27.34, 37.94], [26.16, 39.75], [24.29, 41.01], [22.95, 40.64], [23.4, 39.2], [23.73, 37.98], [22.93, 37.91]] },
    { id: 'paulo', cor: '#2a6fb0', pts: [[35.23, 31.78], [34.89, 32.5], [34.8, 33], [35.3, 33.56], [34.8, 35.9], [33.4, 36.05], [32, 36.1], [29.98, 36.15], [28.5, 36.35], [27.37, 36.6], [26.4, 35.45], [24.8, 34.9], [20, 35.2], [14.45, 35.95], [15.29, 37.07], [15.65, 38.1], [14.1, 40.8], [12.5, 41.9]] }
  ];

  /* lugares: n nome (o mesmo do passaporte), p posição, s 1 carimbo (2: carimbo em breve), il na Terra de Israel,
     j jogos que passam por ali, l lado do nome (l, o, n, s), ic desenho do carimbo */
  var LUGARES_MAPA = [
    { n: 'Belém', p: [35.19, 31.65], s: 1, il: 1, l: 's', ic: '⭐', j: ['aventura', 'rute'], ref: 'Lucas 2:4', t: 'Jesus nasceu em Belém, a cidade de Davi, e foi deitado numa manjedoura.' },
    { n: 'Nazaré', p: [35.3, 32.7], s: 1, il: 1, l: 'n', dx: .33, ic: '🏠', j: ['aventura', 'maria-gabriel'], ref: 'Lucas 2:51', t: 'Jesus cresceu em Nazaré, na Galileia, com Maria e José.' },
    { n: 'Rio Jordão', p: [35.57, 32.05], s: 1, il: 1, ic: '🕊️', j: ['aventura', 'naama', 'machado'], ref: 'Mateus 3:13', t: 'João batizou Jesus no rio Jordão, e o Espírito desceu como uma pomba.' },
    { n: 'Mar da Galileia', p: [35.63, 32.83], s: 1, il: 1, ic: '⛵', j: ['aventura', 'acalma-mar', 'pesca', 'parabolas', 'milagres', 'apostolos', 'sobre-aguas', 'tome'], ref: 'Lucas 5:1', t: 'Jesus chamou pescadores para segui-lo e acalmou a tempestade neste mar.' },
    { n: 'O monte', p: [35.42, 32.95], s: 1, il: 1, l: 'n', dx: -.7, ic: '⛰️', j: ['aventura', 'paes-peixes', 'sermao-monte'], ref: 'João 6:3', t: 'Num monte perto do mar da Galileia, Jesus ensinou o povo e alimentou a multidão.' },
    { n: 'Jerusalém', p: [35.23, 31.78], s: 1, il: 1, l: 'l', dy: .6, ic: '🏛️', j: ['aventura', 'simeao-ana', 'ressurreicao', 'salomao', 'jerusalem', 'neemias', 'pentecostes', 'pedro-anjo', 'isaias', 'rei-davi', 'jeremias', 'josias', 'nicodemos', 'josafa', 'zacarias', 'porta-templo', 'joas', 'ezequias', 'betesda', 'cego-nascenca', 'mefibosete', 'oferta-viuva', 'jesus-voltara'], ref: 'Mateus 21:10', t: 'Jesus entrou em Jerusalém aclamado pelo povo. Ali morreu na cruz e ressuscitou ao terceiro dia.' },
    { n: 'Jericó', p: [35.44, 31.87], s: 1, il: 1, ic: '🎺', j: ['raabe', 'jerico', 'bartimeu', 'zaqueu', 'jornada'], ref: 'Josué 6:20', t: 'As muralhas de Jericó caíram quando o povo obedeceu a Deus e gritou.' },
    { n: 'Vale de Elá', p: [34.96, 31.69], s: 1, il: 1, l: 'o', ic: '🪨', j: ['davi'], ref: '1 Samuel 17:2', t: 'Neste vale, o jovem Davi venceu o gigante Golias confiando no Senhor.' },
    { n: 'Monte Carmelo', p: [35.05, 32.73], s: 1, il: 1, l: 'o', ic: '🔥', j: ['elias', 'sunamita', 'jornada'], ref: '1 Reis 18:38', t: 'No monte Carmelo, Deus respondeu à oração de Elias com fogo do céu.' },
    { n: 'Siló', p: [35.29, 32.06], s: 1, il: 1, l: 'o', ic: '👂', j: ['samuel', 'jornada'], ref: '1 Samuel 3:3', t: 'Em Siló ficava a casa do Senhor, onde o menino Samuel ouviu Deus chamar o seu nome.' },
    { n: 'Fonte de Harode', p: [35.38, 32.55], m: [35.5, 32.45], s: 1, il: 1, l: 'l', ic: '🏺', j: ['gideao', 'jornada'], ref: 'Juízes 7:1', t: 'Junto à fonte de Harode, Deus escolheu os trezentos homens de Gideão.' },
    { n: 'Betel', p: [35.22, 31.93], s: 1, il: 1, l: 'o', dy: -.35, ic: '🪜', j: ['jaco', 'jornada'], ref: 'Gênesis 28:19', t: 'Em Betel, Jacó sonhou com uma escada até o céu, e Deus prometeu estar com ele.' },
    { n: 'Gaza', p: [34.46, 31.5], s: 1, il: 1, l: 's', ic: '📜', j: ['filipe', 'sansao', 'jornada'], ref: 'Atos 8:26', t: 'Na estrada de Jerusalém a Gaza, Filipe falou de Jesus a um homem da Etiópia. Muito antes, Sansão esteve preso nesta cidade.' },
    { n: 'Monte Tabor', p: [35.39, 32.69], m: [35.66, 32.7], s: 1, il: 1, ic: '🌴', j: ['debora', 'jornada'], ref: 'Juízes 4:6', t: 'Baraque reuniu dez mil homens no monte Tabor, e Débora foi com ele. Deus deu a vitória a Israel.' },
    { n: 'Sicar', p: [35.28, 32.21], s: 1, il: 1, ic: '⛲', j: ['samaritana', 'jornada'], ref: 'João 4:5', t: 'Perto de Sicar ficava o poço de Jacó, onde Jesus falou da água viva a uma mulher de Samaria.' },
    { n: 'Siquém', p: [35.28, 32.21], m: [35.02, 32.21], s: 1, il: 1, l: 'o', ic: '👑', j: ['dois-reinos', 'jornada'], ref: '1 Reis 12:1', t: 'Em Siquém, o povo se reuniu para fazer Roboão rei, e o reino se dividiu. Muito antes, Abraão levantou ali um altar a Deus.' },
    { n: 'Samaria', p: [35.19, 32.28], m: [35.15, 32.38], s: 1, il: 1, l: 'o', ic: '💐', j: ['dez-leprosos', 'jornada'], ref: 'Lucas 17:11', t: 'Entre a Samaria e a Galileia, Jesus curou dez homens com lepra. Só um voltou para agradecer, e era samaritano.' },
    { n: 'Hebrom', p: [35.1, 31.42], s: 1, il: 1, l: 's', ic: '🍇', j: ['doze-espias', 'jornada'], ref: 'Números 13:22', t: 'Os doze espias passaram por Hebrom quando foram conhecer Canaã. Muito antes, Abraão morou ali e construiu um altar ao Senhor.' },
    { n: 'Suném', p: [35.33, 32.61], m: [35.24, 32.5], s: 1, il: 1, l: 'n', ic: '🚪', j: ['sunamita', 'jornada'], ref: '2 Reis 4:8', t: 'Em Suném, uma mulher bondosa preparou um quarto para o profeta Eliseu. Depois, Deus devolveu a vida ao filho dela.' },
    { n: 'Dotã', p: [35.24, 32.41], m: [35.38, 32.34], s: 1, il: 1, ic: '🐎', j: ['carros-fogo', 'jornada'], ref: '2 Reis 6:13', t: 'Em Dotã, soldados cercaram a cidade, mas Eliseu não teve medo: o monte estava cheio de cavalos e carros de fogo.' },
    { n: 'Naim', p: [35.35, 32.63], m: [35.56, 32.575], s: 1, il: 1, ic: '💐', j: ['centuriao', 'jornada'], ref: 'Lucas 7:11', t: 'Na porta da cidade de Naim, Jesus viu uma viúva que chorava e devolveu a vida ao seu único filho.' },
    { n: 'Berseba', p: [34.79, 31.25], s: 1, il: 1, l: 'o', ic: '🏜️', j: ['agar-ismael', 'jornada'], ref: 'Gênesis 21:14', t: 'No deserto de Berseba, Deus mostrou um poço a Agar e salvou Ismael. Depois, Abraão plantou ali uma árvore e orou ao Senhor.' },
    { n: 'Jope', p: [34.75, 32.05], s: 1, il: 1, l: 'o', ic: '🧵', j: ['dorcas-cornelio', 'jornada'], ref: 'Atos 9:36', t: 'Em Jope, junto ao mar, Dorcas fazia roupas para as viúvas, e Pedro teve a visão do lençol. Muito antes, Jonas embarcou neste porto para fugir de Deus.' },
    { n: 'Cesareia', p: [34.89, 32.5], s: 1, il: 1, l: 'o', ic: '⚓', j: ['dorcas-cornelio', 'jornada'], ref: 'Atos 10:1', t: 'Em Cesareia, Pedro contou a boa notícia de Jesus na casa do centurião Cornélio. Mais tarde, Paulo ficou preso nesta cidade antes de ir para Roma.' },
    { n: 'Betânia', p: [35.26, 31.77], m: [35.37, 31.63], s: 1, il: 1, ic: '🌅', j: ['lazaro', 'marta-maria', 'jornada'], ref: 'João 11:1', t: 'Em Betânia moravam Marta, Maria e Lázaro, amigos de Jesus. Ali Jesus chamou Lázaro para fora do túmulo.' },
    { n: 'Emaús', p: [34.99, 31.84], s: 1, il: 1, l: 'o', dy: .15, ic: '🥖', j: ['emaus', 'jornada'], ref: 'Lucas 24:13', t: 'No caminho de Emaús, Jesus ressuscitado andou com dois discípulos, que o reconheceram ao partir o pão. O lugar exato da aldeia não é conhecido.' },
    { n: 'Caná', p: [35.3, 32.84], m: [35.17, 32.93], s: 1, il: 1, l: 'o', ic: '🍇', j: ['cana', 'jornada'], ref: 'João 2:1', t: 'Numa festa de casamento em Caná, Jesus transformou água em vinho. Foi o seu primeiro sinal.' },
    { n: 'Cafarnaum', p: [35.57, 32.88], m: [35.76, 33.02], s: 1, il: 1, ic: '🏘️', j: ['quatro-amigos', 'filha-jairo', 'centuriao', 'jornada'], ref: 'Marcos 2:1', t: 'Em Cafarnaum, quatro amigos abriram o telhado de uma casa para levar um homem até Jesus.' },
    { n: 'Monte Ararate', p: [44.3, 39.7], s: 1, l: 'n', ic: '🌈', j: ['missao-noe'], ref: 'Gênesis 8:4', t: 'Depois do dilúvio, a arca de Noé parou sobre os montes de Ararate.' },
    { n: 'Nínive', p: [43.15, 36.36], s: 1, ic: '🐋', j: ['jonas'], ref: 'Jonas 3:3', t: 'Jonas pregou em Nínive, a grande cidade, e o povo se arrependeu.' },
    { n: 'Babilônia', p: [44.42, 32.54], s: 1, l: 'n', ic: '🦁', j: ['daniel', 'ezequiel', 'jornada'], ref: 'Daniel 1:1', t: 'Na Babilônia, Daniel orava a Deus, e Deus o livrou da cova dos leões.' },
    { n: 'Babel', p: [44.42, 32.54], m: [42.35, 33.5], s: 1, l: 'o', ic: '🧱', j: ['babel', 'jornada'], ref: 'Gênesis 11:9', t: 'Em Babel, Deus confundiu a língua dos construtores da torre. No mesmo lugar ficou depois a cidade de Babilônia.' },
    { n: 'Egito', p: [31.25, 30.0], s: 1, l: 'o', ic: '🌾', j: ['jose', 'moises'], ref: 'Gênesis 41:41', t: 'José governou o Egito e guardou trigo para os anos de fome. Muito tempo depois, Deus tirou o seu povo de lá com Moisés.' },
    { n: 'Monte Sinai', p: [33.97, 28.54], s: 1, ic: '📜', j: ['moises', 'bezalel'], ref: 'Êxodo 19:2', t: 'No monte Sinai, Deus deu a Moisés os dez mandamentos.' },
    { n: 'Refidim', p: [33.66, 28.72], m: [33.05, 29.45], s: 1, l: 'l', ic: '🙌', j: ['maos-erguidas', 'jornada'], ref: 'Êxodo 17:8', t: 'Em Refidim, perto do Sinai, Arão e Hur seguraram as mãos cansadas de Moisés. Ninguém sabe o lugar exato.' },
    { n: 'Atenas', p: [23.73, 37.98], s: 1, l: 's', ic: '🏺', j: ['paulo'], ref: 'Atos 17:22', t: 'Em Atenas, Paulo falou do Deus que fez o mundo e tudo o que nele há.' },
    { n: 'Roma', p: [12.5, 41.9], s: 1, ic: '⛵', j: ['paulo'], ref: 'Atos 28:16', t: 'Paulo chegou a Roma e ali anunciava o reino de Deus a todos que o visitavam.' },
    { n: 'Susã', p: [48.25, 32.19], s: 1, l: 's', dx: -.8, ic: '👑', j: ['ester', 'jornada'], ref: 'Ester 4:16', t: 'Em Susã, a rainha Ester teve coragem de falar com o rei para salvar o seu povo.' },
    { n: 'Ur dos caldeus', p: [46.1, 30.96], l: 'o', ref: 'Gênesis 11:31', t: 'Abraão morava em Ur quando Deus o chamou para uma terra nova.' },
    { n: 'Harã', p: [39.03, 36.87], s: 1, l: 'n', ic: '✨', j: ['abraao', 'isaque-rebeca', 'jaco', 'jornada'], ref: 'Gênesis 12:4', t: 'De Harã, Abraão partiu para Canaã, como o Senhor lhe tinha dito.' },
    { n: 'Damasco', p: [36.3, 33.51], ref: 'Atos 9:3', t: 'No caminho de Damasco, Saulo viu uma luz do céu e ouviu a voz de Jesus.' },
    { n: 'Antioquia', p: [36.16, 36.2], s: 1, ic: '🤗', j: ['barnabe', 'jornada'], ref: 'Atos 11:26', t: 'Em Antioquia, os discípulos foram chamados de cristãos pela primeira vez.' },
    { n: 'Tarso', p: [34.9, 36.92], l: 'n', j: ['barnabe'], ref: 'Atos 22:3', t: 'Tarso era a cidade onde Paulo nasceu.' },
    { n: 'Éfeso', p: [27.34, 37.94], l: 'o', s: 1, ic: '⛺', j: ['aquila-priscila', 'timoteo', 'jornada'], ref: 'Atos 19:10', t: 'Paulo ensinou em Éfeso durante dois anos, e muita gente ouviu a palavra do Senhor.' },
    { n: 'Listra', p: [32.34, 37.6], s: 1, l: 's', ic: '🌱', j: ['timoteo', 'jornada'], ref: 'Atos 16:1', t: 'Em Listra morava Timóteo, que desde pequeno conhecia as Escrituras. Dali ele saiu para viajar com Paulo.' },
    { n: 'Colossos', p: [29.26, 37.79], s: 1, l: 's', ic: '✉️', j: ['onesimo', 'jornada'], ref: 'Colossenses 1:2', t: 'Em Colossos, a igreja se reunia na casa de Filemom. Paulo pediu que ele recebesse Onésimo como um irmão amado.' },
    { n: 'Corinto', p: [22.93, 37.91], l: 'o', j: ['aquila-priscila'], ref: 'Atos 18:3', t: 'Em Corinto, Paulo fazia tendas para viver e anunciava Jesus.' },
    { n: 'Filipos', p: [24.29, 41.01], s: 1, l: 'l', dy: -.35, ic: '🎶', j: ['filipos', 'paulo', 'jornada'], ref: 'Atos 16:25', t: 'Em Filipos, Paulo e Silas oravam e cantavam louvores a Deus na prisão.' },
    { n: 'Malta', p: [14.42, 35.92], l: 's', ref: 'Atos 28:1', t: 'O navio de Paulo naufragou, e todos chegaram salvos à ilha de Malta.' }
  ];
  /* nomes de regiões, mares e rios (só enfeite) */
  var NOMES = {
    mundo: [['Mar Grande', 20, 34.3], ['Mar Vermelho', 36.4, 24.6], ['Rio Nilo', 29.6, 27.6], ['Rio Eufrates', 39.3, 34.9], ['Rio Tigre', 45.1, 35.3], ['Mesopotâmia', 43, 34.45], ['Ásia Menor', 32.2, 38.9], ['Grécia', 21.4, 39.9], ['Itália', 15.4, 41.25], ['Deserto da Arábia', 41.5, 27]],
    israel: [['Mar Grande', 34.15, 32.4], ['Mar Morto', 35.92, 31.25], ['Judeia', 34.98, 31.02], ['Galileia', 35.22, 33.2]]
  };
  /* uma terra de Israel só, no mapa inteiro (os lugares ficam muito juntos) */
  var ISRAEL = { n: 'Terra de Israel', p: [35.3, 31.95], grupo: 1, ic: '🔍' };

  var estado = { vista: 'mundo', rotas: { abraao: 1, exodo: 1, paulo: 1 }, sel: null };
  var alvo = null;

  function feitos() { var d = window.Progresso ? Progresso.dados() : { lugares: [] }; return d.lugares || []; }
  function visiveis(vid) {
    return vid === 'mundo' ? LUGARES_MAPA.filter(function (l) { return !l.il; }).concat([ISRAEL]) : LUGARES_MAPA.filter(function (l) { var v = VISTAS.israel; return l.p[0] > v.lon[0] && l.p[0] < v.lon[1] && l.p[1] > v.lat[0] && l.p[1] < v.lat[1]; });
  }
  function estadoDe(l, tem) {
    if (l.grupo) { var il = LUGARES_MAPA.filter(function (x) { return x.il && x.s === 1; }); var n = il.filter(function (x) { return tem.indexOf(x.n) >= 0; }).length; return { tem: n === il.length, n: n, de: il.length }; }
    return { tem: l.s && tem.indexOf(l.n) >= 0 };
  }

  function svg() {
    var vid = estado.vista, v = VISTAS[vid], F = v.fonte, R = v.r, tem = feitos(), s = '';
    var halo = ' paint-order="stroke" stroke="#fbf3dc" stroke-width="' + r1(F * .28) + '" stroke-linejoin="round"';
    s += '<rect width="' + v.w + '" height="' + v.h + '" fill="#efdcaa"/>';
    /* areia do deserto */
    for (var i = 0; i < 70; i++) { var px = [24 + (i * 37 % 26), 24.3 + (i * 53 % 50) / 10], dp = xy(v, vid === 'israel' ? [34.4 + (i * 29 % 25) / 10, 30.5 + (i * 13 % 9) / 10] : px); s += '<circle cx="' + dp[0] + '" cy="' + dp[1] + '" r="' + r1(R * .12) + '" fill="#c9ab6a" opacity=".5"/>'; }
    MONTES.forEach(function (m) {
      var q = xy(v, m), k = R * 1.1 * (m[2] || .8);
      if (q[0] < -20 || q[0] > v.w + 20 || q[1] < -20 || q[1] > v.h + 20) return;
      s += '<path d="M' + r1(q[0] - k) + ' ' + r1(q[1] + k * .6) + ' L' + q[0] + ' ' + r1(q[1] - k * .7) + ' L' + r1(q[0] + k) + ' ' + r1(q[1] + k * .6) + 'Z" fill="#c9a46a" stroke="#8a6a3a" stroke-width="' + r1(R * .14) + '" stroke-linejoin="round"/>' +
        '<path d="M' + r1(q[0] - k * .3) + ' ' + r1(q[1] - k * .25) + ' L' + q[0] + ' ' + r1(q[1] - k * .7) + ' L' + r1(q[0] + k * .3) + ' ' + r1(q[1] - k * .25) + '" fill="#fbf3dc" opacity=".7"/>';
    });
    s += '<g fill="#8fc8e8" stroke="#4f86a8" stroke-width="' + r1(R * .18) + '" stroke-linejoin="round">' + MARES.map(function (m) { return '<path d="' + suave(v, m, true) + '"/>'; }).join('') + '</g>';
    s += '<g fill="#efdcaa" stroke="#4f86a8" stroke-width="' + r1(R * .16) + '" stroke-linejoin="round">' + ILHAS.map(function (m) { return '<path d="' + suave(v, m, true) + '"/>'; }).join('') + '</g>';
    s += '<g fill="none" stroke="#4f9ac8" stroke-width="' + r1(R * .28) + '" stroke-linecap="round" stroke-linejoin="round">' + RIOS.map(function (m) { return '<path d="' + suave(v, m) + '"/>'; }).join('') + '</g>';
    /* ondinhas no mar */
    (vid === 'mundo' ? [[18, 35.3], [27, 33.2], [16.5, 33.5], [30.5, 33.2], [24, 36.6]] : [[34.3, 32.9], [34.2, 31.9], [34.5, 33.3]]).forEach(function (o) {
      var q = xy(v, o), k = R * .6; s += '<path d="M' + r1(q[0] - k * 2) + ' ' + q[1] + ' q' + r1(k) + ' ' + r1(-k) + ' ' + r1(k * 2) + ' 0 t' + r1(k * 2) + ' 0" fill="none" stroke="#fff" stroke-width="' + r1(R * .16) + '" opacity=".7" stroke-linecap="round"/>';
    });
    s += NOMES[vid].map(function (n) { var q = xy(v, [n[1], n[2]]); return '<text x="' + q[0] + '" y="' + q[1] + '" text-anchor="middle" font-size="' + r1(F * .9) + '" font-style="italic" fill="#6a5434"' + halo + '>' + esc(T(n[0])) + '</text>'; }).join('');
    /* caminhos */
    s += ROTAS.filter(function (r) { return estado.rotas[r.id]; }).map(function (r) {
      return '<path d="' + suave(v, r.pts) + '" fill="none" stroke="' + r.cor + '" stroke-width="' + r1(R * .3) + '" stroke-dasharray="' + r1(R * .7) + ' ' + r1(R * .5) + '" stroke-linecap="round" opacity=".85"/>';
    }).join('');
    /* lugares */
    var ultimo = tem.length ? tem[tem.length - 1] : null, posEx = null;
    visiveis(vid).forEach(function (l) {
      var q = xy(v, l.m || l.p), e = estadoDe(l, tem), sel = estado.sel === l.n, nome = T(l.n);
      var rr = l.s || l.grupo ? R : R * .45;
      var rot = nome + (l.grupo ? ' · ' + T('{n} de {t} carimbos', { n: e.n, t: e.de }) : l.s === 1 ? ' · ' + T(e.tem ? 'Carimbado' : 'Ainda não visitado') : l.s === 2 ? ' · ' + T('Em breve na Jornada') : '');
      var lado = l.l || 'l', tx = q[0] + (l.dx || 0) * F + (lado === 'l' ? rr + F * .3 : lado === 'o' ? -rr - F * .3 : 0), ty = q[1] + (l.dy || 0) * F + (lado === 'n' ? -rr - F * .35 : lado === 's' ? rr + F * .95 : F * .35);
      var cor = e.tem ? '#c0392b' : l.s === 2 ? '#bdb3a0' : '#fffaf0';
      /* lugar muito perto de outro: o carimbo fica ao lado, com uma linha até o ponto certo */
      if (l.m) { var c0 = xy(v, l.p); s += '<path d="M' + c0.join(' ') + ' L' + q.join(' ') + '" stroke="#22303c" stroke-width="' + r1(R * .14) + '"/><circle cx="' + c0[0] + '" cy="' + c0[1] + '" r="' + r1(R * .28) + '" fill="#22303c"/>'; }
      s += '<g class="mapa-l' + (sel ? ' sel' : '') + '" tabindex="0" role="button" aria-label="' + esc(rot) + '" data-l="' + esc(l.n) + '">' +
        '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + r1(rr + F * .55) + '" fill="transparent"/>' +
        (sel ? '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + r1(rr * 1.45) + '" fill="none" stroke="#ffc83a" stroke-width="' + r1(R * .3) + '"/>' : '') +
        (l.s || l.grupo ? '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + rr + '" fill="' + cor + '" stroke="#22303c" stroke-width="' + r1(R * .17) + '"' + (e.tem || l.grupo ? '' : ' stroke-dasharray="' + r1(R * .35) + ' ' + r1(R * .25) + '"') + '/>' +
          '<text x="' + q[0] + '" y="' + r1(q[1] + rr * .38) + '" text-anchor="middle" font-size="' + r1(rr * 1.05) + '"' + (e.tem || l.grupo ? '' : ' opacity=".55"') + '>' + l.ic + '</text>'
          : '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + r1(rr) + '" fill="#22303c" stroke="#fbf3dc" stroke-width="' + r1(R * .12) + '"/>') +
        '<text x="' + r1(tx) + '" y="' + r1(ty) + '" text-anchor="' + (lado === 'l' ? 'start' : lado === 'o' ? 'end' : 'middle') + '" font-size="' + r1(l.s || l.grupo ? F : F * .82) + '" font-weight="' + (l.s || l.grupo ? 800 : 700) + '" fill="#22303c"' + halo + '>' + esc(nome) + '</text></g>';
      if (ultimo && (l.n === ultimo || (l.grupo && LUGARES_MAPA.some(function (x) { return x.il && x.n === ultimo; })))) posEx = [q[0], q[1], lado === 'o' ? 1 : -1];
    });
    /* o explorador fica no último lugar carimbado */
    if (posEx && window.Explorador && Explorador.tem()) s += '<g class="mapa-ex" pointer-events="none">' + Explorador.desenho(null, r1(posEx[0] + posEx[2] * R * 2.2), r1(posEx[1] + R * .9), { s: v.ex, f: posEx[2] > 0 }) + '</g>';
    return '<svg class="mapa-svg ' + vid + '" viewBox="0 0 ' + v.w + ' ' + v.h + '" role="group" aria-label="' + esc(T(vid === 'mundo' ? 'Mapa das terras da Bíblia' : 'Mapa da Terra de Israel')) + '">' + s + '</svg>';
  }

  function ficha() {
    var l = LUGARES_MAPA.concat([ISRAEL]).filter(function (x) { return x.n === estado.sel; })[0], tem = feitos();
    if (!l) {
      var de = LUGARES_MAPA.filter(function (x) { return x.s === 1; }), n = de.filter(function (x) { return tem.indexOf(x.n) >= 0; }).length;
      return '<p><b>' + esc(T('{n} de {t} carimbos', { n: n, t: de.length })) + '</b> · ' + esc(T('Toque num lugar do mapa para saber o que aconteceu ali.')) + '</p>';
    }
    var e = estadoDe(l, tem);
    if (l.grupo) return '<h4>' + esc(T(l.n)) + '</h4><p>' + esc(T('Belém, Nazaré, Jerusalém e outros lugares da vida de Jesus ficam bem pertinho uns dos outros.')) + ' <b>' + esc(T('{n} de {t} carimbos', { n: e.n, t: e.de })) + '</b></p>' +
      '<div class="btns"><button class="btn azul" type="button" data-mapa-vista="israel">🔍 ' + esc(T('Ver a Terra de Israel de perto')) + '</button></div>';
    var selo = l.s === 1 ? '<span class="mapa-selo' + (e.tem ? ' tem' : '') + '">' + esc(T(e.tem ? 'Carimbado' : 'Ainda não visitado')) + '</span>' : l.s === 2 ? '<span class="mapa-selo breve">' + esc(T('Em breve na Jornada')) + '</span>' : '';
    var jogos = (l.j || []).map(function (id) { var j = (window.CATALOGO || []).filter(function (x) { return x.id === id; })[0]; return j ? '<a class="chip" href="#' + id + '">▶ ' + esc(T(j.nome)) + '</a>' : ''; }).join('');
    var bib = window.Jogos && Jogos.biblia ? Jogos.biblia(l.ref) : '<span class="pequeno">' + esc(ref(l.ref)) + '</span>';
    return '<h4>' + (l.ic ? '<span aria-hidden="true">' + l.ic + '</span> ' : '') + esc(T(l.n)) + ' ' + selo + '</h4><p>' + esc(T(l.t)) + '</p><div class="mapa-acoes">' + bib + jogos + '</div>';
  }

  function desenhar(foco) {
    if (!alvo || !document.body.contains(alvo)) return;
    var velho = alvo.querySelector('.mapa-rolo'), rolar = velho && velho.dataset.vista === estado.vista ? velho.scrollLeft : null;
    var bt = function (k, nome, ico) { return '<button class="chip" type="button" data-mapa-vista="' + k + '" aria-pressed="' + (estado.vista === k) + '">' + ico + ' ' + esc(T(nome)) + '</button>'; };
    alvo.classList.toggle('mapa-em-pe', estado.vista === 'israel');
    alvo.innerHTML = '<div class="mapa-barra"><div class="mapa-vistas" role="group" aria-label="' + esc(T('Vista do mapa')) + '">' + bt('mundo', 'Mapa inteiro', '🗺️') + bt('israel', 'Terra de Israel', '🔍') + '</div>' +
      '<div class="mapa-rotas" role="group" aria-label="' + esc(T('Caminhos')) + '">' + ROTAS.filter(function (r) { return r.nome; }).map(function (r) {
        return '<button class="chip" type="button" data-mapa-rota="' + r.id + '" aria-pressed="' + !!estado.rotas[r.id] + '"><i style="--rc:' + r.cor + '"></i>' + esc(T(r.nome)) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="mapa-rolo" data-vista="' + estado.vista + '">' + svg() + '</div><div class="mapa-ficha" aria-live="polite">' + ficha() + '</div>';
    /* no celular o mapa inteiro rola de lado: começa mostrando Israel e o Egito, e não volta ao começo a cada toque */
    var ro = alvo.querySelector('.mapa-rolo');
    ro.scrollLeft = rolar !== null ? rolar : (ro.scrollWidth - ro.clientWidth) * (estado.vista === 'mundo' ? .62 : .5);
    if (foco) { var f = alvo.querySelector(foco); if (f) f.focus({ preventScroll: true }); }
  }
  function escolher(n) {
    estado.sel = n; desenhar('.mapa-l[data-l="' + n.replace(/"/g, '') + '"]');
    /* o botão "ler na Bíblia" precisa da lista dos livros e do núcleo dos jogos */
    if (!window.Jogos || !window.LIVROS) Promise.all([BD.script('js/livros.js'), BD.script('js/nucleo/jogos.js')]).then(function () { if (window.I18N && I18N.dados) I18N.dados(); var f = alvo.querySelector('.mapa-ficha'); if (f) f.innerHTML = ficha(); }, function () { });
  }

  function montar(el) {
    alvo = el; desenhar();
    if (el.dataset.mapaPronto) return;
    el.dataset.mapaPronto = 1;
    el.addEventListener('click', function (e) {
      var v = e.target.closest('[data-mapa-vista]'), r = e.target.closest('[data-mapa-rota]'), l = e.target.closest('.mapa-l');
      if (v) { estado.vista = v.dataset.mapaVista; if (estado.vista === 'israel' && estado.sel === ISRAEL.n) estado.sel = null; desenhar('[data-mapa-vista="' + estado.vista + '"]'); }
      else if (r) { estado.rotas[r.dataset.mapaRota] = !estado.rotas[r.dataset.mapaRota]; desenhar('[data-mapa-rota="' + r.dataset.mapaRota + '"]'); }
      else if (l) escolher(l.dataset.l);
    });
    el.addEventListener('keydown', function (e) {
      var l = e.target.closest && e.target.closest('.mapa-l');
      if (l && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); escolher(l.dataset.l); }
    });
  }

  return { montar: montar, lugares: LUGARES_MAPA, vistas: VISTAS, xy: xy };
})();
