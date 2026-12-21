/* Monte o tabernáculo (G04): a planta do tabernáculo vista de cima, montada na ordem de Êxodo 40:17-33.
   Depois, "o caminho até a presença de Deus" (da porta do pátio até a arca) e o véu rasgado (Mateus 27:51).
   Desenho fora de escala: a tenda aparece maior que no pátio real (100 × 50 côvados), para caber cada peça. */
Jogos.registrar('tabernaculo', (() => {
  const K = 'stroke="#22303c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const k1 = 'stroke="#22303c" stroke-width="1.3" stroke-linejoin="round"';
  const OURO = '#e3b23c', BRONZE = '#b87333', AZUL = '#3a5fb0', ROXO = '#7f3f9a', ESCARLATE = '#b5352a';
  const g = (x, y, s, corpo) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + corpo + '</g>';
  const LISTRAS = (x, y, w, h, vert) => [AZUL, ROXO, ESCARLATE, '#fffaf0'].map((c, i) => vert
    ? '<rect x="' + x + '" y="' + (y + i * h / 4) + '" width="' + w + '" height="' + (h / 4 + .3) + '" fill="' + c + '"/>'
    : '<rect x="' + (x + i * w / 4) + '" y="' + y + '" width="' + (w / 4 + .3) + '" height="' + h + '" fill="' + c + '"/>').join('');

  /* os objetos, de lado, com a base em (x, y) */
  const ARCA = (x, y, s) => g(x, y, s, '<path d="M-20 -4 H20" stroke="#8a5a32" stroke-width="2.6"/><rect x="-14" y="-14" width="28" height="14" fill="' + OURO + '" ' + k1 + '/><rect x="-15" y="-17" width="30" height="4" fill="#f2cf5b" ' + k1 + '/>' +
    '<path d="M-13 -17 Q-15 -27 -5 -29 Q-9 -23 -2 -19Z M13 -17 Q15 -27 5 -29 Q9 -23 2 -19Z" fill="#f2cf5b" ' + k1 + '/>');
  const CANDELABRO = (x, y, s) => {
    let c = '<path d="M-6 0 H6 L3 -4 H-3Z" fill="' + OURO + '" ' + k1 + '/><path d="M0 -4 V-30" stroke="' + OURO + '" stroke-width="3"/>';
    [6, 11, 16].forEach((w) => { c += '<path d="M-' + w + ' -30 Q-' + w + ' -' + (30 - w * .9).toFixed(1) + ' 0 -' + (30 - w * .9 - 2).toFixed(1) + ' Q' + w + ' -' + (30 - w * .9).toFixed(1) + ' ' + w + ' -30" fill="none" stroke="' + OURO + '" stroke-width="2.4"/>'; });
    [-16, -11, -6, 0, 6, 11, 16].forEach((px) => { c += '<path d="M' + px + ' -31 q-2 -3 0 -6 q2 3 0 6Z" fill="#ffb23a" stroke="#c9561a" stroke-width=".6"/>'; });
    return g(x, y, s, c);
  };
  const MESA = (x, y, s) => g(x, y, s, '<path d="M-13 0 V-14 M13 0 V-14" stroke="' + OURO + '" stroke-width="3"/><rect x="-16" y="-17" width="32" height="4" fill="' + OURO + '" ' + k1 + '/>' +
    [-8, 8].map((px) => [0, 1, 2].map((i) => '<ellipse cx="' + px + '" cy="' + (-19.5 - i * 3.4) + '" rx="6" ry="2.2" fill="#e3a857" stroke="#22303c" stroke-width=".9"/>').join('')).join(''));
  const INCENSO = (x, y, s) => g(x, y, s, '<rect x="-7" y="-20" width="14" height="20" fill="' + OURO + '" ' + k1 + '/><path d="M-8 -20 v-3 h3 v3 M5 -20 v-3 h3 v3" fill="' + OURO + '" ' + k1 + '/>' +
    '<path d="M0 -22 q-4 -6 0 -10 q4 -5 0 -10" stroke="#9a94b0" stroke-width="2" fill="none"/>');
  const BACIA = (x, y, s) => g(x, y, s, '<path d="M-6 0 H6 L3 -10 H-3Z" fill="' + BRONZE + '" ' + k1 + '/><path d="M-14 -12 Q0 -2 14 -12Z" fill="' + BRONZE + '" ' + k1 + '/><ellipse cx="0" cy="-12" rx="14" ry="3" fill="#7cc6f2" ' + k1 + '/>');
  const ALTAR = (x, y, s) => g(x, y, s, '<rect x="-15" y="-18" width="30" height="18" fill="' + BRONZE + '" ' + k1 + '/><path d="M-16 -18 v-4 h4 v4 M12 -18 v-4 h4 v4" fill="' + BRONZE + '" ' + k1 + '/>' +
    '<path d="M-15 -9 H15 M-5 -18 V0 M5 -18 V0" stroke="#7d4a1f" stroke-width="1"/>' + D.fogo(0, -18, .45));

  /* a planta: pátio de x 14 a 306, y 44 a 176; tenda de x 40 a 172, y 88 a 132; Lugar Santíssimo até x 84 */
  const CHAO = '<rect width="320" height="200" fill="#ecd9a8"/>' + [[30, 20], [120, 12], [250, 26], [60, 190], [200, 188], [300, 186]].map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="#d4bb85"/>').join('') +
    '<rect x="14" y="44" width="292" height="132" fill="#f3e6c4" stroke="#d9c08a" stroke-width="1.5" stroke-dasharray="5 4"/><rect x="30" y="80" width="168" height="60" fill="#fbf3dd" stroke="#d9c08a" stroke-width="1.5" stroke-dasharray="4 3"/>';
  const POSTES = (x1, y1, x2, y2, n) => { let s = ''; for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.2" fill="' + BRONZE + '" stroke="#22303c" stroke-width=".8"/>'; } return s; };
  const PATIO = '<path d="M306 88 V44 H14 V176 H306 V132" fill="none" stroke="#fffaf0" stroke-width="6"/><path d="M306 88 V44 H14 V176 H306 V132" fill="none" stroke="#22303c" stroke-width="1" stroke-dasharray="1 0" opacity=".25"/>' +
    POSTES(14, 44, 306, 44, 20) + POSTES(14, 176, 306, 176, 20) + POSTES(14, 44, 14, 176, 10) + POSTES(306, 44, 306, 88, 3) + POSTES(306, 132, 306, 176, 3);
  const PORTA = '<g>' + LISTRAS(302, 88, 8, 44, true) + '<rect x="302" y="88" width="8" height="44" fill="none" ' + k1 + '/>' + POSTES(306, 88, 306, 132, 4) + '</g>';
  const TENDA = '<rect x="30" y="80" width="168" height="60" fill="none" stroke="' + OURO + '" stroke-width="5"/><rect x="27.5" y="77.5" width="173" height="65" fill="none" ' + k1 + '/>' +
    '<path d="M198 83 V137" stroke="#fbf3dd" stroke-width="5"/>' + LISTRAS(196, 83, 5, 54, true);
  const VEU = '<g>' + LISTRAS(88, 83, 5, 54, true) + '<path d="M90.5 94 l-3 4 l3 4 l3 -4Z M90.5 118 l-3 4 l3 4 l3 -4Z" fill="#f2cf5b" stroke="#22303c" stroke-width=".6"/></g>';

  /* [id, nome, desenho, x, y, r, explicação, referência] na ordem de Êxodo 40 */
  const PECAS = [
    ['tenda', 'A tenda (as tábuas de ouro)', TENDA, 176, 110, 20, 'Moisés levantou o tabernáculo: tábuas de madeira de acácia cobertas de ouro, com cortinas por cima.', 'Êxodo 40:18-19'],
    ['arca', 'A arca da aliança', ARCA(60, 120, 1.05), 60, 108, 15, 'A arca, com as tábuas da Lei dentro, ficou no Lugar Santíssimo.', 'Êxodo 40:20-21'],
    ['veu', 'O véu', VEU, 90, 110, 12, 'Um véu azul, roxo e vermelho, bordado com querubins, separava o Lugar Santo do Lugar Santíssimo.', 'Êxodo 26:31-33'],
    ['mesa', 'A mesa dos pães', MESA(154, 102, .9), 154, 92, 13, 'A mesa ficou do lado norte, com os pães da Presença sempre diante do Senhor.', 'Êxodo 40:22-23'],
    ['candelabro', 'O candelabro de ouro', CANDELABRO(154, 136, .78), 154, 124, 13, 'O candelabro ficou do lado sul, em frente à mesa, para iluminar o Lugar Santo.', 'Êxodo 40:24-25'],
    ['incenso', 'O altar do incenso', INCENSO(114, 122, .85), 114, 112, 11, 'O altar de ouro do incenso ficou bem em frente ao véu.', 'Êxodo 40:26-27'],
    ['altar', 'O altar de bronze', ALTAR(268, 122, 1.05), 268, 110, 16, 'O altar dos holocaustos ficou no pátio, perto da entrada, para as ofertas.', 'Êxodo 40:29'],
    ['bacia', 'A bacia de bronze', BACIA(228, 120, 1.05), 228, 110, 13, 'A bacia ficou entre a tenda e o altar. Os sacerdotes lavavam as mãos e os pés antes de entrar.', 'Êxodo 40:30-32'],
    ['patio', 'As cortinas do pátio', PATIO, 160, 44, 18, 'Em volta de tudo, cortinas de linho branco presas em colunas fechavam o pátio.', 'Êxodo 40:33'],
    ['porta', 'A porta do pátio', PORTA, 306, 110, 14, 'A única entrada do pátio ficava do lado do nascer do sol, com uma cortina azul, roxa e vermelha.', 'Êxodo 27:16']
  ];
  const DE_LADO = (nuvem) => D.ceu('day') + (nuvem ? '<path d="M200 60 q-8 -22 14 -24 q8 -18 28 -6 q20 -8 24 12 q14 8 2 20Z" fill="#fff" stroke="#c7d3de" stroke-width="2"/><path d="M226 66 q-4 -10 0 -12" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>' : '') +
    D.deserto(140) + '<path d="M10 128 H310" stroke="#fffaf0" stroke-width="26"/>' + POSTES(10, 115, 310, 115, 15).replace(/r="2.2"/g, 'r="2.6"') +
    '<path d="M150 112 L210 84 L296 104 V160 H150Z" fill="#6e4a3a" stroke="#22303c" stroke-width="2.4"/><path d="M150 112 L210 84 L296 104" fill="none" stroke="#a0806a" stroke-width="4"/>' + LISTRAS(150, 112, 30, 48, false) +
    ALTAR(70, 166, 1.2) + BACIA(118, 166, 1.1) + '<path d="M0 166 H320" stroke="#22303c" stroke-width="1.5" opacity=".3"/>';

  let atual = null;
  function iniciar(el, c) {
    const { T, esc } = c;
    const nv = c.nivel();
    const usar = PECAS.filter((p) => nv === 2 || (nv === 1 ? p[0] !== 'incenso' && p[0] !== 'porta' : ['tenda', 'arca', 'mesa', 'candelabro', 'altar', 'bacia'].includes(p[0])));
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: DE_LADO(true), titulo: T('Monte o tabernáculo'), quem: T('Deus'), fala: T('Façam para mim um santuário, e eu habitarei no meio deles. Façam tudo conforme o modelo que vou mostrar a você.'), ref: 'Êxodo 25:8-9', botao: T('Ver a planta') });
      if (!c.vivo()) return;
      await new Promise((pronto) => {
        el.innerHTML = '<p class="jg-sub">' + esc(T('Esta é a planta do tabernáculo, vista de cima. Coloque cada parte no seu lugar.')) + ' ' + c.biblia('Êxodo 40:17-33') + '</p>';
        const caixa = document.createElement('div'); el.appendChild(caixa);
        const pecas = usar.map((p) => ({ id: p[0], nome: T(p[1]), svg: p[2], x: p[3], y: p[4], r: p[5], txt: T(p[6]) }));
        atual = Construir.criar(caixa, {
          titulo: T('A planta do tabernáculo'), cena: CHAO, pecas, emOrdem: nv > 0,
          pedido: (i) => T('Agora: {p}', { p: pecas[i].nome }),
          dica: T('O lado da porta é o do nascer do sol (à direita). A arca fica no fundo da tenda, no Lugar Santíssimo.'),
          aoEncaixar: (p) => p.txt,
          aoFim: (e) => { erros += Math.min(4, e.erros); setTimeout(pronto, 1600); }
        });
      });
      if (!c.vivo()) return;
      if (nv > 0) {
        erros += await Painel.montar(el, { arte: CHAO + PECAS.map((p) => p[2]).join(''), titulo: T('O caminho até a presença de Deus'), texto: T('Toque nas partes na ordem em que o sacerdote passava, da entrada até a arca.'),
          partes: ['A porta do pátio', 'O altar de bronze', 'A bacia de bronze', 'O altar do incenso', 'O véu', 'A arca da aliança'].map((t) => T(t)) });
        if (!c.vivo()) return;
      }
      erros += await Painel.escolha(el, { arte: CHAO + usar.map((p) => p[2]).join(''), pergunta: T('Quem podia entrar no Lugar Santíssimo, onde ficava a arca?'),
        opcoes: [T('Só o sumo sacerdote, uma vez por ano'), T('Qualquer pessoa do povo'), T('Os sacerdotes, todos os dias')].concat(nv ? [T('Só Moisés')] : []), certa: 0,
        explica: T('Só o sumo sacerdote entrava, uma vez por ano, no Dia da Expiação, levando o sangue do sacrifício pelos pecados do povo.'), ref: 'Hebreus 9:7', seguir: T('Continuar') });
      if (!c.vivo()) return;
      await Painel.conversa(el, { arte: '<rect width="320" height="200" fill="#2a2350"/>' + D.raios(160, 100, '#ffc83a', .35) + '<path d="M130 20 V180 M190 20 V180" stroke="#c9a24a" stroke-width="6"/>' +
        '<path d="M134 20 H158 L150 80 L160 110 L148 180 H134Z" fill="' + ROXO + '" ' + K + '/><path d="M186 20 H162 L170 80 L160 110 L172 180 H186Z" fill="' + AZUL + '" ' + K + '/>',
        titulo: T('O véu se rasgou'), fala: T('Quando Jesus morreu na cruz, o véu do templo se rasgou de alto a baixo. Por meio de Jesus, qualquer pessoa pode chegar perto de Deus.'), ref: 'Mateus 27:51', botao: T('Continuar') });
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1, arte: DE_LADO(true),
        titulo: T('Morada no meio do povo'), texto: T('Você montou o tabernáculo com {n} partes, com {e} erros. Deus quis morar no meio do seu povo, e em Jesus ele veio morar entre nós.', { n: usar.length, e: erros }),
        verso: T('O Verbo se fez carne e habitou entre nós.'), ref: 'João 1:14', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { if (atual) atual.parar(); } };
})());
