/* Profissões bíblicas (E17): o lugar de trabalho de cada pessoa da Bíblia, desenhado, e a pergunta
   "Qual era o trabalho de...?". Para os maiores, no fim liga-se cada pessoa à sua profissão. */
Jogos.registrar('profissoes', (() => {
  const K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const MOEDAS = (x, y) => [[0, 0], [10, -3], [20, 1], [6, -9], [16, -11]].map((m) => '<ellipse cx="' + (x + m[0]) + '" cy="' + (y + m[1]) + '" rx="6" ry="3.4" fill="#ffc83a" stroke="#22303c" stroke-width="1.6"/>').join('');
  const MESA = (x, y, w) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="8" fill="#a0703f" ' + K + '/><rect x="' + (x + 6) + '" y="' + (y + 8) + '" width="7" height="' + (186 - y - 8) + '" fill="#8a5a33" ' + K + '/><rect x="' + (x + w - 13) + '" y="' + (y + 8) + '" width="7" height="' + (186 - y - 8) + '" fill="#8a5a33" ' + K + '/>';
  const TECIDO = (x, y, c) => '<path d="M' + x + ' ' + y + ' h36 v40 q-18 6 -36 0Z" fill="' + c + '" ' + K + '/><path d="M' + x + ' ' + (y + 10) + ' h36" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>';
  const PALACIO = '<rect width="320" height="200" fill="#e9d3a6"/>' + [40, 120, 200, 280].map((x) => '<rect x="' + (x - 9) + '" y="20" width="18" height="150" fill="#fffaf0" ' + K + '/>').join('') + '<rect y="12" width="320" height="12" fill="#c9a24a" ' + K + '/>' + '<rect y="170" width="320" height="30" fill="#b89a6a"/>';

  /* [pessoa, profissão, explicação, referência, cena, nível mínimo] */
  const ITENS = [
    ['Pedro', 'Pescador', 'Pedro e o irmão André estavam lançando as redes no mar da Galileia quando Jesus os chamou.', 'Mateus 4:18-19',
      () => D.ceu('dawn') + D.morros(110, '#9ab88a', '#86a676') + D.mar(120, '#2f86c6') + D.P(168, 124, { c: '#5a7a9a', b: '#a0702c', k: 1, h: 2, d: true, a: 'segura', s: 1 }) + D.barco(200, 132, 1.1) +
        '<path d="M214 104 Q250 110 262 150 L222 160Z" fill="#e8dcc6" fill-opacity=".35" stroke="#e8dcc6" stroke-width="2.4"/><path d="M226 120 L240 156 M240 112 L252 152 M218 134 L258 136" stroke="#e8dcc6" stroke-width="1.6"/>' + D.peixe(90, 170, .9, '#f08a3a') + D.peixe(250, 176, .8, '#7cc6f2', true), 0],
    ['Davi', 'Pastor de ovelhas', 'Antes de ser rei, Davi, o filho mais novo de Jessé, cuidava das ovelhas do pai.', '1 Samuel 16:11',
      () => D.ceu('day') + D.morros(120, '#a9d692', '#86bb6c') + D.chao(150, '#8cc56b') + D.ovelha(180, 182, 1.2) + D.ovelha(220, 188, 1) + D.ovelha(262, 178, 1.1) + D.P(110, 188, { c: '#c96f4a', k: 1, h: 1, a: 'cajado', s: 1.2 }), 0],
    ['Paulo', 'Fazedor de tendas', 'Em Corinto, Paulo morou com Áquila e Priscila e trabalhava com eles, porque também fazia tendas.', 'Atos 18:3',
      () => D.ceu('desert') + D.chao(150, '#e8d5a8') + D.tenda(220, 176, 1.3, '#b07a4a') + '<path d="M70 176 h70 l-10 -26 h-50Z" fill="#c9a064" ' + K + '/><path d="M80 166 h50" stroke="#8a5a33" stroke-width="2" stroke-dasharray="4 3"/>' + D.P(150, 188, { c: '#7a5a8a', b: '#c9a24a', k: 1, h: 3, d: true, a: 'segura', s: 1.1 }), 1],
    ['José, o marido de Maria', 'Carpinteiro', 'Em Nazaré, as pessoas diziam de Jesus: "Não é este o filho do carpinteiro?"', 'Mateus 13:55',
      () => '<rect width="320" height="200" fill="#e9d3a6"/><rect y="160" width="320" height="40" fill="#b8925a"/>' + MESA(150, 140, 120) + '<rect x="170" y="126" width="80" height="12" fill="#d9a560" ' + K + '/><path d="M60 186 V120 M76 186 V120 M92 186 V120" stroke="#c9944e" stroke-width="12"/><path d="M54 120 h44" stroke="#22303c" stroke-width="2"/><path d="M196 118 l20 -6 v6Z" fill="#c7ced6" ' + K + '/>' + D.P(130, 188, { c: '#8a6a4a', b: '#5e4a3c', k: 1, h: 3, d: true, a: 'segura', s: 1.1 }), 0],
    ['Lucas', 'Médico', 'Paulo escreveu: "Saúdam vocês Lucas, o médico amado, e Demas." Lucas também escreveu o Evangelho de Lucas e o livro de Atos.', 'Colossenses 4:14',
      () => '<rect width="320" height="200" fill="#e9d3a6"/><rect y="160" width="320" height="40" fill="#b8925a"/>' + MESA(160, 136, 120) + [180, 204, 228, 252].map((x, i) => '<path d="M' + (x - 8) + ' 136 q-2 -16 4 -18 h8 q6 2 4 18Z" fill="' + ['#c9774a', '#7ab0c9', '#c9a24a', '#8a6aa8'][i] + '" ' + K + '/>').join('') + D.rolo(220, 104, .8) + D.P(110, 188, { c: '#3a8a7a', k: 1, h: 0, d: true, a: 'segura', s: 1.1 }), 1],
    ['Lídia', 'Vendedora de tecidos de púrpura', 'Lídia, da cidade de Tiatira, vendia tecidos de púrpura, uma cor muito cara. Ela ouviu Paulo e creu em Jesus.', 'Atos 16:14',
      () => D.ceu('day') + D.chao(150, '#d9c08a') + MESA(150, 130, 140) + TECIDO(160, 92, '#7a3a8a') + TECIDO(200, 92, '#a05ab0') + TECIDO(240, 92, '#5a2a6a') + D.P(100, 188, { c: '#7a3a8a', v: '#a05ab0', m: true, k: 2, a: 'abertos', s: 1.1 }), 2],
    ['Mateus', 'Cobrador de impostos', 'Jesus viu Mateus sentado na coletoria, onde se pagavam os impostos, e disse: "Siga-me." Ele se levantou e o seguiu.', 'Mateus 9:9',
      () => D.ceu('day') + D.casa(20, 150, 90, 70, '#e9cf9e') + D.chao(150, '#d9c08a') + MESA(150, 140, 130) + MOEDAS(180, 136) + MOEDAS(230, 136) + D.rolo(260, 128, .6) + D.P(214, 150, { c: '#3a7a5a', b: '#c9a24a', k: 1, h: 1, d: true, a: 'segura', s: 1 }), 0],
    ['Neemias', 'Copeiro do rei', 'Neemias servia o vinho ao rei Artaxerxes. Era um cargo de muita confiança, e foi assim que ele pôde pedir ajuda para reconstruir Jerusalém.', 'Neemias 1:11',
      () => PALACIO + D.P(220, 186, { c: '#6a5acd', b: '#ffc83a', r: true, k: 2, h: 1, d: true, a: 'segura', s: 1.2 }) + '<path d="M118 124 h16 l-3 14 h-10Z" fill="#ffc83a" ' + K + '/><path d="M126 138 v10 M120 150 h12" stroke="#22303c" stroke-width="2.4"/>' + D.P(130, 188, { c: '#c9a24a', b: '#7a4a24', k: 1, h: 1, a: 'segura', s: 1.1 }), 1],
    ['Débora', 'Juíza de Israel', 'Débora era profetisa e julgava Israel. Ela se sentava debaixo de uma palmeira, e o povo ia até ela para resolver as suas questões.', 'Juízes 4:4-5',
      () => D.ceu('day') + D.morros(130, '#c9b98a', '#b5a47a') + D.chao(160, '#d9c08a') + D.palmeira(150, 170, 1.4) + D.P(150, 186, { c: '#c94f8a', m: true, k: 1, h: 2, a: 'abertos', s: 1.1 }) + D.P(240, 188, { c: '#5a8acb', k: 1, h: 3, d: true, a: 'ora', s: 1 }), 1],
    ['Esdras', 'Escriba, mestre da Lei de Moisés', 'Esdras era escriba e conhecia muito bem a Lei que o Senhor tinha dado por meio de Moisés. Ele a lia e ensinava ao povo.', 'Esdras 7:6',
      () => '<rect width="320" height="200" fill="#c9b08a"/><rect y="160" width="320" height="40" fill="#8a6a4a"/>' + D.rolo(200, 120, 2.2) + D.P(110, 188, { c: '#3a5a8a', b: '#fbf0d4', u: '#fbf0d4', k: 1, h: 3, d: '#e8e2d6', a: 'segura', s: 1.2 }), 1],
    ['Arão', 'Sacerdote', 'Deus escolheu Arão, o irmão de Moisés, e os filhos dele para servirem como sacerdotes no tabernáculo.', 'Êxodo 28:1',
      () => D.ceu('desert') + D.chao(150, '#e8d5a8') + D.tenda(230, 170, 1.6, '#f3e6c8') + '<rect x="120" y="150" width="40" height="30" fill="#c9a24a" ' + K + '/>' + D.fogo(140, 150, .7) + D.P(80, 188, { c: '#fbf0d4', b: '#3a6aa0', u: '#fbf0d4', k: 1, h: 3, d: '#e8e2d6', a: 'cima', s: 1.2 }), 2],
    ['Cornélio', 'Centurião do exército romano', 'Cornélio era centurião, um oficial que comandava cem soldados. Ele temia a Deus, orava e ajudava os pobres.', 'Atos 10:1-2',
      () => D.ceu('day') + D.casa(180, 150, 120, 80, '#f3e6c8') + D.chao(150, '#d9c08a') + D.P(110, 188, { c: '#c0392b', b: '#c7ced6', k: 0, h: 0, a: 'ora', s: 1.2 }) + '<path d="M97 127 q13 -16 26 0" fill="#c7ced6" ' + K + '/><path d="M110 113 v-8" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/>', 2]
  ];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const lista = c.sortear(ITENS.filter((x) => x[5] <= nv), [5, 7, 9][nv]);
    const nOps = [3, 4, 4][nv];
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.mar(150, '#2f86c6') + D.chao(150, '#d9c08a') + D.ovelha(60, 176, 1.1) + D.P(110, 182, { c: '#c96f4a', k: 1, h: 1, a: 'cajado', s: 1 }) + D.P(200, 182, { c: '#5a7a9a', b: '#a0702c', k: 1, h: 2, d: true, a: 'segura', s: 1 }) + D.tenda(270, 176, .9, '#b07a4a'),
        titulo: T('Profissões bíblicas'), fala: T('Na Bíblia, Deus chamou pessoas de muitas profissões: pescadores, pastores, médicos, juízes e reis. Descubra o trabalho de cada uma.'), botao: T('Começar') });
      for (let i = 0; i < lista.length; i++) {
        if (!c.vivo()) return;
        const [pessoa, prof, expl, ref, cena] = lista[i];
        const outras = c.sortear(ITENS.filter((x) => x[1] !== prof), nOps - 1).map((x) => T(x[1]));
        erros += await Painel.escolha(el, { topo: Painel.placar([[T('Pessoa'), (i + 1) + '/' + lista.length], [T('Erros'), erros]]),
          arte: cena(), pergunta: T('Qual era o trabalho de {n}?', { n: T(pessoa) }), opcoes: [T(prof)].concat(outras), certa: 0, explica: T(expl), ref,
          seguir: i < lista.length - 1 ? T('Próxima pessoa') : T('Continuar') });
      }
      if (!c.vivo()) return;
      if (nv > 0) {
        erros += await Painel.ligar(el, { titulo: T('Ligue cada pessoa ao seu trabalho'), texto: T('Toque numa pessoa e depois no trabalho dela.'),
          pares: c.sortear(lista, 5).map((x) => [T(x[0]), T(x[1])]) });
        if (!c.vivo()) return;
      }
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1,
        arte: D.ceu('day') + D.morros(130, '#a9d692', '#86bb6c') + D.chao(160, '#d9c08a') + [['#5a7a9a', 'segura', 2], ['#c96f4a', 'cajado', 1], ['#3a8a7a', 'abertos', 0], ['#c94f8a', 'cima', 2], ['#7a5a8a', 'segura', 3]].map((p, i) => D.P(50 + i * 55, 188, { c: p[0], a: p[1], k: 1, h: p[2], m: p[0] === '#c94f8a', s: 1 })).join(''),
        titulo: T('Trabalho para Deus'), texto: T('Você conheceu {n} profissões da Bíblia, com {e} erros. Qualquer trabalho feito com dedicação pode honrar a Deus.', { n: lista.length, e: erros }),
        verso: T('Tudo o que fizerem, façam de todo o coração, como para o Senhor.'), ref: 'Colossenses 3:23', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
