/* Objetos da Bíblia (E19): um objeto desenhado num pedestal, como num museu, e a pergunta
   "Em que história ele aparece?". Depois de acertar, a ficha conta o que aconteceu. */
Jogos.registrar('objetos', (() => {
  const K = 'stroke="#22303c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const g = (corpo) => '<g transform="translate(160 118)">' + corpo + '</g>';
  /* objetos desenhados em volta de (0, 0), com uns 120 de largura */
  const OBJ = {
    trombeta: g('<path d="M-60 20 Q-20 30 20 4 Q46 -14 58 -44 L70 -36 Q60 -4 26 18 Q-16 44 -62 32Z" fill="#e8d2a6" ' + K + '/><path d="M-62 20 V32" stroke="#22303c" stroke-width="3"/><path d="M-30 25 q4 8 0 14 M0 18 q6 8 2 16 M26 2 q8 6 6 14" fill="none" stroke="#c9a87a" stroke-width="2.4"/>'),
    funda: g('<path d="M-50 -40 Q-30 20 -8 30 M50 -40 Q30 20 8 30" fill="none" stroke="#8a5a33" stroke-width="4"/><path d="M-14 26 Q0 44 14 26 Q0 18 -14 26Z" fill="#a0703f" ' + K + '/><circle cx="0" cy="22" r="10" fill="#9a9a9a" ' + K + '/>' +
      [[-70, 40], [-56, 46], [60, 44]].map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#b8b2a6" ' + K + ' stroke-width="2"/>').join('')),
    cesto: g('<path d="M-60 -10 Q-58 30 0 34 Q58 30 60 -10Z" fill="#c9a064" ' + K + '/><path d="M-56 4 Q0 18 56 4 M-50 18 Q0 30 50 18" fill="none" stroke="#8b6a3a" stroke-width="2.4"/><path d="M-64 -12 Q0 -24 64 -12" fill="none" stroke="#5e4a2a" stroke-width="5"/><path d="M-60 -12 Q0 -2 60 -12" fill="none" stroke="#2a2a2a" stroke-width="3" opacity=".6"/>'),
    manjedoura: g('<path d="M-56 40 L-40 -10 H40 L56 40 M-46 40 L-30 0 M46 40 L30 0" fill="none" stroke="#7a4a24" stroke-width="6"/><path d="M-46 -10 H46 L38 14 H-38Z" fill="#a0703f" ' + K + '/><path d="M-40 -10 q10 -14 20 -2 q10 -14 22 -2 q10 -12 20 0" fill="#f2d16b" ' + K + ' stroke-width="2"/>'),
    alabastro: g('<path d="M-10 -46 H10 V-38 Q30 -30 30 0 Q30 34 0 40 Q-30 34 -30 0 Q-30 -30 -10 -38Z" fill="#f3eee4" ' + K + '/><path d="M-20 -10 Q0 0 20 -10 M-24 12 Q0 22 24 12" fill="none" stroke="#d8cbb4" stroke-width="2.4"/><ellipse cx="0" cy="-46" rx="12" ry="4" fill="#e3d8c4" ' + K + ' stroke-width="2"/><path d="M34 -40 q6 -10 0 -18 M44 -34 q8 -10 2 -20" fill="none" stroke="#c9a6f0" stroke-width="3"/>'),
    talhas: g([-40, 0, 40].map((x) => '<path d="M' + (x - 12) + ' -36 H' + (x + 12) + ' L' + (x + 16) + ' 30 Q' + x + ' 38 ' + (x - 16) + ' 30Z" fill="#cfc5b4" ' + K + '/><path d="M' + (x - 13) + ' -20 H' + (x + 13) + '" stroke="#a89c86" stroke-width="2.4"/>').join('') + '<ellipse cx="40" cy="-36" rx="12" ry="4" fill="#8a2a4a" ' + K + ' stroke-width="2"/>'),
    cetro: g('<path d="M-56 44 L40 -34" stroke="#22303c" stroke-width="11"/><path d="M-56 44 L40 -34" stroke="#ffc83a" stroke-width="6"/><circle cx="44" cy="-38" r="14" fill="#ffc83a" ' + K + '/><circle cx="44" cy="-38" r="5" fill="#e8503a"/>'),
    tunica: g('<path d="M-16 -50 H16 L30 -44 L66 -4 L56 6 L28 -22 L36 52 H-36 L-28 -22 L-56 6 L-66 -4 L-30 -44Z" fill="#e8503a" ' + K + '/>' + ['#ffc83a', '#3aa6dd', '#2fbf4a', '#8a4fb0', '#ffc83a'].map((c, i) => '<path d="M' + (-29 + i * .8) + ' ' + (-12 + i * 13) + ' H' + (29 + i * .8) + '" stroke="' + c + '" stroke-width="6"/>').join('') + '<path d="M50 -12 l10 -10 M-50 -12 l-10 -10" stroke="#ffc83a" stroke-width="5"/><path d="M-8 -50 Q0 -40 8 -50" fill="none" stroke="#22303c" stroke-width="2.4"/>'),
    escada: g('<path d="M-30 50 L-6 -60 M30 50 L6 -60" stroke="#c9a24a" stroke-width="6"/>' + [0, 1, 2, 3, 4, 5].map((i) => { const y = 40 - i * 18, d = 30 - (i * 4.6); return '<path d="M' + (-d + 2) + ' ' + y + ' H' + (d - 2) + '" stroke="#c9a24a" stroke-width="5"/>'; }).join('') + '<circle cx="0" cy="-64" r="18" fill="#fff3b0" opacity=".6"/>'),
    moedas: g('<ellipse cx="-18" cy="10" rx="20" ry="20" fill="#c98a52" ' + K + '/><ellipse cx="20" cy="0" rx="20" ry="20" fill="#d9a060" ' + K + '/><circle cx="-18" cy="10" r="11" fill="none" stroke="#8a5a33" stroke-width="2"/><circle cx="20" cy="0" r="11" fill="none" stroke="#8a5a33" stroke-width="2"/>'),
    rede: g('<path d="M-60 -40 Q0 -54 60 -40 L44 30 Q0 46 -44 30Z" fill="#e8dcc6" fill-opacity=".35" ' + K + '/>' + [-40, -20, 0, 20, 40].map((x) => '<path d="M' + x + ' -48 L' + (x * .74) + ' 38" stroke="#c9b08a" stroke-width="2"/>').join('') + [-24, -4, 16].map((y) => '<path d="M-56 ' + y + ' Q0 ' + (y + 10) + ' 56 ' + y + '" fill="none" stroke="#c9b08a" stroke-width="2"/>').join('') +
      D.peixe(-24, 0, 1.1, '#f08a3a') + D.peixe(14, 14, 1.1, '#7cc6f2', true) + D.peixe(20, -18, 1, '#ffd23a')),
    panos: g('<path d="M-60 30 Q-58 -6 -20 -10 L50 -14 Q62 -8 58 6 L52 30Z" fill="#fbf8f0" ' + K + '/><path d="M-50 20 Q0 12 50 14 M-44 8 Q0 2 46 2" fill="none" stroke="#ddd4c0" stroke-width="2.4"/><path d="M-30 -34 q14 -10 28 0 q-4 12 -14 12 q-10 0 -14 -12Z" fill="#fbf8f0" ' + K + '/>'),
    candelabro: g('<path d="M0 44 V-30 M-14 44 H14" stroke="#c9a24a" stroke-width="7"/>' + [1, 2, 3].map((i) => '<path d="M' + (-i * 17) + ' -30 V' + (-8 + i * 8) + ' Q' + (-i * 17) + ' ' + (6 + i * 8) + ' 0 ' + (6 + i * 8) + ' Q' + (i * 17) + ' ' + (6 + i * 8) + ' ' + (i * 17) + ' ' + (-8 + i * 8) + ' V-30" fill="none" stroke="#c9a24a" stroke-width="5"/>').join('') +
      [-51, -34, -17, 0, 17, 34, 51].map((x) => '<path d="M' + x + ' -32 q-5 -8 0 -16 q5 8 0 16Z" fill="#ffc83a" stroke="#f59b3a" stroke-width="1.6"/>').join('')),
    coroaEspinhos: g('<ellipse cx="0" cy="0" rx="50" ry="22" fill="none" stroke="#6a4a2a" stroke-width="8"/><ellipse cx="0" cy="0" rx="50" ry="22" fill="none" stroke="#8a6a3a" stroke-width="3" stroke-dasharray="10 6"/>' +
      [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => { const r = a * Math.PI / 180, x = Math.cos(r) * 50, y = Math.sin(r) * 22; return '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + ' l' + (Math.cos(r) * 10).toFixed(1) + ' ' + (Math.sin(r) * 8 - 4).toFixed(1) + '" stroke="#4a3220" stroke-width="2.4"/>'; }).join(''))
  };
  /* [objeto, nome, história, explicação, referência, nível mínimo] */
  const ITENS = [
    ['trombeta', 'Trombetas de chifre de carneiro', 'A queda de Jericó', 'Os sacerdotes tocaram as trombetas, o povo gritou, e as muralhas de Jericó caíram.', 'Josué 6:20', 0],
    ['funda', 'Uma funda e pedras lisas', 'Davi e Golias', 'Davi pôs uma pedra na funda, atirou, e a pedra acertou a testa do gigante Golias.', '1 Samuel 17:49', 0],
    ['cesto', 'Um cesto de junco', 'O bebê Moisés no rio', 'A mãe de Moisés fez um cesto de junco, passou piche e o colocou entre os juncos do rio Nilo.', 'Êxodo 2:3', 0],
    ['manjedoura', 'Uma manjedoura', 'O nascimento de Jesus', 'Maria enrolou o bebê em panos e o deitou numa manjedoura, porque não havia lugar para eles na hospedaria.', 'Lucas 2:7', 0],
    ['alabastro', 'Um vaso de alabastro com perfume', 'A mulher que ungiu Jesus', 'Uma mulher quebrou um vaso de alabastro com perfume muito caro e o derramou sobre a cabeça de Jesus.', 'Marcos 14:3', 1],
    ['talhas', 'Seis talhas de pedra', 'O casamento em Caná', 'Jesus mandou encher de água as talhas de pedra, e a água virou um vinho muito bom.', 'João 2:6-7', 1],
    ['cetro', 'Um cetro de ouro', 'A rainha Ester diante do rei', 'O rei estendeu para Ester o cetro de ouro: era sinal de que ela podia se aproximar sem ser castigada.', 'Ester 5:2', 1],
    ['tunica', 'Uma túnica especial', 'José e seus irmãos', 'Jacó deu a José uma túnica especial. Os irmãos ficaram com inveja e venderam José como escravo.', 'Gênesis 37:3-4', 0],
    ['escada', 'Uma escada até o céu', 'O sonho de Jacó', 'Jacó sonhou com uma escada que ia da terra ao céu, e os anjos de Deus subiam e desciam por ela.', 'Gênesis 28:12', 1],
    ['moedas', 'Duas moedinhas', 'A oferta da viúva pobre', 'Uma viúva pobre deu duas moedinhas. Jesus disse que ela deu mais do que todos, porque deu tudo o que tinha.', 'Marcos 12:42-44', 0],
    ['rede', 'Uma rede cheia de peixes', 'A pesca maravilhosa', 'Pedro obedeceu a Jesus e lançou as redes de novo. Pegaram tantos peixes que as redes começaram a se romper.', 'Lucas 5:6', 0],
    ['panos', 'Panos de linho dobrados', 'O túmulo vazio', 'Pedro e João entraram no túmulo e viram só os panos de linho. Jesus tinha ressuscitado!', 'João 20:6-7', 0],
    ['candelabro', 'Um candelabro de sete lâmpadas', 'O tabernáculo no deserto', 'Deus mandou fazer para o tabernáculo um candelabro de ouro puro, com sete lâmpadas.', 'Êxodo 25:31-37', 2],
    ['coroaEspinhos', 'Uma coroa de espinhos', 'A crucificação de Jesus', 'Os soldados trançaram uma coroa de espinhos e a puseram na cabeça de Jesus. Ele sofreu isso por amor a nós.', 'João 19:2', 2]
  ];
  const MUSEU = (k) => '<rect width="320" height="200" fill="#efe3c8"/><rect y="0" width="320" height="10" fill="#c9a24a"/>' +
    '<circle cx="160" cy="110" r="84" fill="#fff8e6"/><path d="M86 168 H234 L226 186 H94Z" fill="#b8a48a" ' + K + '/><rect x="98" y="160" width="124" height="10" rx="3" fill="#cdbb9e" ' + K + '/>' + OBJ[k];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const lista = c.sortear(ITENS.filter((x) => x[5] <= nv), [6, 8, 10][nv]);
    const nOps = [3, 4, 4][nv];
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: MUSEU('funda'), titulo: T('Objetos da Bíblia'), fala: T('Boas-vindas ao museu da Bíblia! Cada objeto aparece numa história. Olhe com atenção e descubra que história é essa.'), botao: T('Entrar no museu') });
      for (let i = 0; i < lista.length; i++) {
        if (!c.vivo()) return;
        const [k, nome, hist, expl, ref] = lista[i];
        const outras = c.sortear(ITENS.filter((x) => x[2] !== hist), nOps - 1).map((x) => T(x[2]));
        erros += await Painel.escolha(el, { topo: Painel.placar([[T('Objeto'), (i + 1) + '/' + lista.length], [T('Erros'), erros]]),
          arte: MUSEU(k), sub: T(nome), pergunta: T('Em que história aparece este objeto?'), opcoes: [T(hist)].concat(outras), certa: 0, explica: T(expl), ref,
          seguir: i < lista.length - 1 ? T('Próximo objeto') : T('Continuar') });
      }
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1,
        arte: '<rect width="320" height="200" fill="#efe3c8"/>' + [60, 160, 260].map((x) => '<circle cx="' + x + '" cy="112" r="46" fill="#fff8e6"/><path d="M' + (x - 40) + ' 160 H' + (x + 40) + ' L' + (x + 34) + ' 176 H' + (x - 34) + 'Z" fill="#b8a48a" ' + K + '/>').join('') +
          [['tunica', 60], ['funda', 160], ['moedas', 260]].map((o) => '<g transform="translate(' + (o[1] - 160 * .7) + ' 34) scale(.7)">' + OBJ[o[0]] + '</g>').join(''),
        titulo: T('Guardião do museu'), texto: T('Você reconheceu {n} objetos das histórias da Bíblia, com {e} erros. Cada objeto lembra o que Deus fez na vida do seu povo.', { n: lista.length, e: erros }),
        verso: T('Lembrem-se das maravilhas que ele fez.'), ref: 'Salmos 105:5', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
