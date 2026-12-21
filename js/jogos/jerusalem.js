/* Objetos escondidos em Jerusalém: a última semana de Jesus, em quatro cenas do motor cena-busca.
   1. A entrada em Jerusalém (Mt 21:1-11; Jo 12:13): a jumenta e o jumentinho, os mantos e os ramos no caminho.
   2. No templo (Mt 21:12-16; Mc 12:41-44): as pombas à venda, a mesa dos cambistas, a caixa das ofertas e as duas moedinhas da viúva.
   3. A última ceia (Lc 22:7-20; Jo 13:4-5): o pão, o cálice, a bacia e a toalha, o cântaro de água e a lamparina.
   4. O túmulo vazio (Mt 28:1-6; Lc 24:1; Jo 20:1-7): a pedra removida, os panos de linho e os perfumes das mulheres. */
Jogos.registrar('jerusalem', (() => {
  const D = window.D;
  const K = 'stroke="#22303c" stroke-width="2.2" stroke-linejoin="round"';
  let atual = null;

  /* objetos desenhados (x, y = base) */
  const O = {
    ramo: (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><path d="M-16 0 Q0 -3 16 -1" stroke="#4f8a3a" stroke-width="2.4" fill="none"/>' +
      [-12, -6, 0, 6, 12].map((i) => '<path d="M' + i + ' -1 l4 -7 M' + i + ' -1 l4 6" stroke="#6fb04f" stroke-width="2.2" stroke-linecap="round"/>').join('') + '</g>',
    manto: (x, y, c) => '<path d="M' + (x - 18) + ' ' + y + ' q6 -6 18 -4 q12 -3 18 4 q-6 5 -18 3 q-12 3 -18 -3Z" fill="' + (c || '#c94f4f') + '" ' + K + '/>' +
      '<path d="M' + (x - 10) + ' ' + (y - 2) + ' h20" stroke="#fff" stroke-width="1.4" opacity=".4"/>',
    gaiola: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-14 0 V-18 Q0 -30 14 -18 V0Z" fill="#f3e2bb" ' + K + '/>' +
      '<ellipse cx="-2" cy="-7" rx="7" ry="4.5" fill="#fff" stroke="#22303c" stroke-width="1.4"/><circle cx="5" cy="-10" r="3" fill="#fff" stroke="#22303c" stroke-width="1.4"/><path d="M8 -10 l2 1 l-2 1" fill="#e8a64a"/>' +
      '<path d="M-7 0 V-23 M0 0 V-25 M7 0 V-23" stroke="#a37f48" stroke-width="1.6"/></g>',
    mesa: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-24" y="-16" width="48" height="6" fill="#a66a3a" ' + K + '/><path d="M-20 -10 V0 M20 -10 V0" stroke="#7a4a24" stroke-width="3"/>' +
      [-14, -6, 4, 13].map((i, k) => '<circle cx="' + i + '" cy="' + (-19 - (k % 2) * 2) + '" r="3" fill="' + (k % 2 ? '#c9c9c9' : '#e8b23a') + '" stroke="#22303c" stroke-width="1.2"/>').join('') + '</g>',
    caixa: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-10" y="-20" width="20" height="20" fill="#8a5a33" ' + K + '/>' +
      '<path d="M-5 -20 Q-10 -36 -14 -40 L14 -40 Q10 -36 5 -20Z" fill="#c9a24a" ' + K + '/></g>',
    moedas: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><circle cx="-3" cy="-3" r="3.2" fill="#c98a52" stroke="#22303c" stroke-width="1.3"/><circle cx="4" cy="-2" r="3.2" fill="#c98a52" stroke="#22303c" stroke-width="1.3"/></g>',
    pao: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><ellipse cx="0" cy="-4" rx="11" ry="5" fill="#e0a95a" ' + K + '/><path d="M-5 -7 q2 2 0 5 M1 -8 q2 2 0 5" stroke="#a8743c" stroke-width="1.3" fill="none"/></g>',
    calice: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-7 -20 H7 Q7 -10 0 -9 Q-7 -10 -7 -20Z" fill="#c9a24a" ' + K + '/><path d="M0 -9 V-2 M-5 0 H5" stroke="#22303c" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M-5 -18 H5" stroke="#8a2a4a" stroke-width="3"/></g>',
    bacia: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-15 -10 H15 Q13 0 0 0 Q-13 0 -15 -10Z" fill="#b87a4a" ' + K + '/><ellipse cx="0" cy="-10" rx="15" ry="3" fill="#7fc4e8" ' + K + ' stroke-width="1.6"/>' +
      '<path d="M16 -12 q6 0 6 6 V2 h-6Z" fill="#fbf6ea" ' + K + ' stroke-width="1.6"/></g>',
    cantaro: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-6 -30 H6 L5 -25 Q14 -18 11 -6 Q8 0 0 0 Q-8 0 -11 -6 Q-14 -18 -5 -25Z" fill="#c9774a" ' + K + '/>' +
      '<path d="M-10 -14 H10" stroke="#8a4a2a" stroke-width="1.6"/></g>',
    lamparina: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-10 -4 Q-10 -10 0 -10 Q10 -10 14 -6 L10 -2 Q0 0 -10 -4Z" fill="#c9774a" ' + K + '/>' +
      '<path d="M13 -8 q2 -8 -1 -12 q6 4 3 12Z" fill="#ffc83a" stroke="#f59b3a" stroke-width="1"/></g>',
    panos: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-16 0 Q-14 -8 -4 -7 Q6 -9 10 -2 Q12 2 0 2Z" fill="#fbf6ea" ' + K + '/>' +
      '<path d="M8 -6 q8 -4 12 2 q-4 4 -12 2Z" fill="#f1ead8" ' + K + ' stroke-width="1.6"/><path d="M-10 -3 q6 -2 12 0" stroke="#d9cdb4" stroke-width="1.4" fill="none"/></g>',
    perfume: (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-3 -22 H3 V-17 Q9 -13 9 -6 Q9 0 0 0 Q-9 0 -9 -6 Q-9 -13 -3 -17Z" fill="#e8dcc6" ' + K + '/>' +
      '<rect x="-4" y="-25" width="8" height="4" fill="#8a5a33" stroke="#22303c" stroke-width="1.4"/></g>'
  };
  const PORTA = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-26" y="-70" width="52" height="70" fill="#d9b77a" ' + K + '/><path d="M-14 0 V-34 a14 14 0 0 1 28 0 V0Z" fill="#5a3e26" ' + K + '/>' +
    [-24, -12, 0, 12].map((i) => '<rect x="' + i + '" y="-78" width="9" height="9" fill="#d9b77a" stroke="#22303c" stroke-width="2"/>').join('') + '</g>';
  const MULTIDAO = (lista) => lista.map(([x, y, cor, s, a, m, f]) => D.P(x, y, { c: cor, k: (x / 7 | 0) % 4, h: (x / 11 | 0) % 4, s: s || .55, a: a || 'cima', m, v: m ? '#e8dcc6' : '', d: !m && x % 3 === 0, f })).join('');

  const CENAS = [
    { titulo: 'A entrada em Jerusalém', ref: 'Mateus 21:8-9',
      fala: 'Muita gente estendeu os mantos no caminho, e outros cortaram ramos das árvores. Todos gritavam: "Hosana ao Filho de Davi! Bendito o que vem em nome do Senhor!"',
      cena: () => D.ceu('day') + D.morros(100, '#c9b98a', '#b5a47a') + D.muralha(0, 134, 320, 50) + PORTA(250, 134) + D.chao(134, '#d9c08a') +
        D.palmeira(30, 150, .8) + D.palmeira(296, 152, .7) + MULTIDAO([[60, 170, '#5a7a9a'], [86, 174, '#c96f4a', .5, 'cima', true], [214, 172, '#7a9a5a'], [236, 176, '#a0784a', .5, 'abertos', true]]) +
        D.J(148, 176, { a: 'abertos', s: .55 }) + '<g transform="translate(150 186)">' + D.jumento(0, 0, .8) + '</g>',
      frente: () => MULTIDAO([[34, 196, '#6a5a8a', .6], [112, 198, '#c9a24a', .55, 'cima', true], [290, 198, '#4f8a7a', .6, 'abertos']]),
      alvos: [['Um ramo de palmeira', () => O.ramo(200, 190, -8), 200, 188, 13], ['Um manto no caminho', () => O.manto(126, 196, '#3a6aa0'), 126, 193, 13],
        ['A jumenta, mãe do jumentinho', () => D.jumento(276, 160, .55, true), 270, 148, 13], ['Uma criança na multidão', () => D.P(186, 142, { c: '#e8a64a', k: 2, h: 3, s: .4, a: 'cima' }), 186, 128, 11],
        ['Outro ramo, perto da palmeira', () => O.ramo(302, 156, -10), 302, 154, 12]],
      fim: 'Jesus entrou em Jerusalém montado num jumentinho, como o profeta Zacarias tinha anunciado: um rei humilde, que vem trazer paz.', fimRef: 'Mateus 21:4-5' },
    { titulo: 'No templo', ref: 'Mateus 21:12-13',
      fala: 'Jesus entrou no templo e expulsou os que vendiam e compravam ali. Virou as mesas dos cambistas e as cadeiras dos que vendiam pombas, e disse: "A minha casa será chamada casa de oração."',
      cena: () => D.ceu('day') + '<rect x="0" y="110" width="320" height="90" fill="#e9d9b4"/><path d="M0 110 H320" stroke="#22303c" stroke-width="2.4"/>' +
        [20, 70, 120, 200, 250, 300].map((x) => '<rect x="' + (x - 6) + '" y="30" width="12" height="80" fill="#fffaf0" ' + K + '/><rect x="' + (x - 9) + '" y="26" width="18" height="6" fill="#e8dcc0" stroke="#22303c" stroke-width="2"/>').join('') +
        '<rect x="0" y="16" width="320" height="12" fill="#f3e6c8" ' + K + '/>' + D.J(160, 172, { a: 'abertos', s: .7 }) +
        MULTIDAO([[60, 186, '#8a6a4a', .6, 'baixo'], [254, 182, '#5a7a9a', .6, 'aponta', false, true]]) +
        [[262, 176], [272, 186], [250, 192], [292, 180]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="#e8b23a" stroke="#22303c" stroke-width="1"/>').join(''),
      frente: () => MULTIDAO([[100, 198, '#6a5a8a', .62, 'baixo', true], [214, 198, '#c94f4f', .62, 'baixo']]) + D.pedra(296, 196, 10, '#c9b48a'),
      alvos: [['As pombas para vender', () => O.gaiola(34, 150), 34, 138, 13], ['A mesa dos cambistas, virada', () => '<g transform="rotate(-24 284 146)">' + O.mesa(284, 150) + '</g>', 282, 140, 15],
        ['A caixa das ofertas', () => O.caixa(130, 124), 130, 104, 12], ['As duas moedinhas da viúva', () => O.moedas(146, 130), 145, 127, 8],
        ['Um cordeiro', () => D.ovelha(196, 148, .5), 198, 140, 11]],
      fim: 'Jesus viu uma viúva pobre pôr duas moedinhas na caixa das ofertas e disse que ela tinha dado mais do que todos, porque deu tudo o que tinha.', fimRef: 'Marcos 12:41-44' },
    { titulo: 'A última ceia', ref: 'Lucas 22:19-20',
      fala: 'Jesus tomou o pão, deu graças, partiu e disse: "Isto é o meu corpo, que é dado por vocês. Façam isto em memória de mim." Depois da ceia, fez o mesmo com o cálice.',
      cena: () => '<rect width="320" height="200" fill="#e7cf9f"/><rect y="150" width="320" height="50" fill="#b88a5a"/><path d="M0 150 H320" stroke="#22303c" stroke-width="2.4"/>' +
        '<path d="M40 40 h40 v50 h-40Z M240 40 h40 v50 h-40Z" fill="#2c3c5a" ' + K + '/><path d="M60 40 v50 M260 40 v50" stroke="#22303c" stroke-width="2"/>' + '<path d="M66 52 a8 8 0 1 0 6 12 a6 6 0 1 1 -6 -12Z" fill="#fff1a8"/><circle cx="52" cy="76" r="1.4" fill="#fff"/><circle cx="268" cy="56" r="1.4" fill="#fff"/>' +
        MULTIDAO([[70, 150, '#5a7a9a', .62, 'baixo'], [104, 148, '#a0784a', .62, 'segura'], [216, 148, '#c94f4f', .62, 'segura', false, true], [250, 150, '#7a9a5a', .62, 'baixo', false, true]]) +
        D.J(160, 146, { a: 'segura', s: .68 }) + '<rect x="40" y="126" width="240" height="12" rx="3" fill="#8a5a33" ' + K + '/><path d="M52 138 V158 M268 138 V158" stroke="#5e3c22" stroke-width="5"/>',
      frente: () => '<rect x="236" y="90" width="48" height="6" fill="#c9a66a" stroke="#22303c" stroke-width="2"/>',
      alvos: [['O pão', () => O.pao(140, 127), 140, 123, 11], ['O cálice', () => O.calice(186, 127), 186, 116, 10],
        ['A bacia e a toalha', () => O.bacia(30, 190), 34, 182, 14], ['O cântaro de água', () => O.cantaro(298, 188), 298, 174, 12],
        ['A lamparina acesa', () => O.lamparina(256, 90), 258, 83, 11]],
      fim: 'Naquela noite Jesus também lavou os pés dos discípulos, para ensinar que devemos servir uns aos outros.', fimRef: 'João 13:14-15' },
    { titulo: 'O túmulo vazio', ref: 'Mateus 28:5-6',
      fala: 'No primeiro dia da semana, bem cedo, as mulheres foram ao túmulo. O anjo disse: "Não tenham medo! Ele não está aqui; ressuscitou, como tinha dito."',
      cena: () => D.ceu('dawn') + D.sol(260, 70, 18) + D.morros(110, '#a9c27c', '#8aab62') + D.chao(150, '#9fcf7a') + D.tumulo(110, 170, 1.2, true) +
        D.P(190, 176, { c: '#fff', w: true, a: 'abertos', s: .62, k: 0, h: 0 }) + D.arvore(296, 160, .9) +
        MULTIDAO([[236, 186, '#c96f4a', .58, 'ora', true, true], [262, 188, '#6a5a8a', .58, 'baixo', true, true]]),
      frente: () => D.arbusto(30, 196, .9) + D.arbusto(214, 198, .7) + D.arbusto(306, 196, .7),
      alvos: [['A pedra removida', () => '', 146, 150, 18], ['Os panos de linho', () => O.panos(94, 168), 94, 164, 11],
        ['Os perfumes das mulheres', () => O.perfume(280, 192), 280, 180, 11], ['O sol nascendo', () => '', 260, 70, 16],
        ['Um vaso de perfume caído', () => '<g transform="rotate(80 64 182)">' + O.perfume(64, 182) + '</g>', 70, 176, 11]],
      fim: 'Pedro e João correram até o túmulo e viram os panos de linho dobrados no lugar. Jesus estava vivo!', fimRef: 'João 20:3-8' }
  ];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const quantos = [3, 4, 5][nv];
    let erros = 0, ajudas = 0, i = 0;
    const tudo = (k) => CENAS[k].cena() + CENAS[k].alvos.map((a) => a[1]()).join('') + CENAS[k].frente();
    async function cena() {
      if (!c.vivo()) return;
      if (i >= CENAS.length) {
        if (window.Progresso) Progresso.lugar('Jerusalém');
        const falhas = erros + ajudas * 2;
        c.final({ estrelas: falhas <= 4 ? 3 : falhas <= 10 ? 2 : 1, arte: tudo(3),
          titulo: T('Testemunha em Jerusalém'), texto: T('Você acompanhou a última semana de Jesus: a entrada na cidade, o templo, a ceia e o túmulo vazio. Ele deu a vida por nós e ressuscitou!'),
          verso: T('Ele não está aqui; ressuscitou, como tinha dito.'), ref: 'Mateus 28:6', deNovo: () => iniciar(el, c) });
        return;
      }
      const C = CENAS[i];
      await Painel.conversa(el, { arte: tudo(i), sub: T('Cena {n} de {t}', { n: i + 1, t: CENAS.length }), titulo: T(C.titulo), fala: T(C.fala), ref: C.ref, botao: T('Procurar') });
      if (!c.vivo()) return;
      const alvos = C.alvos.slice(0, quantos).map((a) => ({ nome: T(a[0]), svg: a[1](), x: a[2], y: a[3], r: a[4] }));
      el.innerHTML = '<p class="jg-sub">' + c.esc(T('Cena {n} de {t}', { n: i + 1, t: CENAS.length }) + ' · ' + T(C.titulo)) + '</p>';
      const caixa = document.createElement('div'); el.appendChild(caixa);
      atual = Busca.criar(caixa, { titulo: T(C.titulo), cena: C.cena(), alvos, frente: C.frente(), dica: T('Ache as coisas da lista.'), ajuda: nv === 0 ? 10 : 20,
        aoFim: async (e) => {
          erros += e.erros; ajudas += e.ajudas;
          if (!c.vivo()) return;
          await Painel.conversa(el, { arte: tudo(i), titulo: T('Muito bem!'), fala: T(C.fim), ref: C.fimRef, botao: i < CENAS.length - 1 ? T('Próxima cena') : T('Continuar') });
          i++; cena();
        } });
    }
    cena();
  }
  return { iniciar, parar() { if (atual) atual.parar(); atual = null; } };
})());
