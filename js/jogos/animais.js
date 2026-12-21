/* Animais da Bíblia (E18): cada cena de uma história tem um animal faltando (o círculo com "?").
   A pessoa escolhe o animal certo entre os desenhos, e ele aparece no lugar dele. */
Jogos.registrar('animais', (() => {
  const L = '#22303c', K = 'stroke="#22303c" stroke-width="2.4" stroke-linejoin="round"';
  const g = (x, y, s, f, corpo) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (f ? -s : s) + ' ' + s + ')">' + corpo + '</g>';
  /* animais desenhados com os pés em (x, y) */
  const A = {
    pomba: (x, y, s, f) => D.pomba(x, y - 12 * s, s, f),
    jumento: (x, y, s, f) => D.jumento(x, y, s, f),
    corvo: (x, y, s, f) => g(x, y, s, f, '<path d="M-2 -6 V0 M6 -6 V0" stroke="#3a3a44" stroke-width="2.4"/><path d="M-24 -10 L-34 -16 L-32 -4Z" fill="#2b2b35" ' + K + '/>' +
      '<path d="M-24 -10 C-14 -24 6 -26 14 -18 C20 -12 16 -4 4 -4 C-8 -4 -18 -6 -24 -10Z" fill="#2b2b35" ' + K + '/><circle cx="16" cy="-22" r="7" fill="#2b2b35" ' + K + '/>' +
      '<path d="M22 -24 L32 -21 L22 -18Z" fill="#3a3a44" ' + K + ' stroke-width="1.6"/><path d="M-10 -14 C-2 -20 6 -18 8 -12" fill="none" stroke="#55556a" stroke-width="2"/><circle cx="18" cy="-23" r="1.6" fill="#fff"/>'),
    peixe: (x, y, s, f) => D.baleia(x, y - 22 * s, s * .62),
    urso: (x, y, s, f) => g(x, y, s, f, '<path d="M-28 0 V-16 Q-30 -34 -6 -34 H8 Q22 -34 24 -22 V0 H15 V-10 H-18 V0Z" fill="#7a4e2d" ' + K + '/>' +
      '<circle cx="26" cy="-32" r="12" fill="#7a4e2d" ' + K + '/><circle cx="19" cy="-42" r="4.5" fill="#7a4e2d" ' + K + '/><ellipse cx="33" cy="-29" rx="5.5" ry="4.2" fill="#c99a6a" ' + K + ' stroke-width="2"/>' +
      '<circle cx="26" cy="-35" r="1.6" fill="' + L + '"/><circle cx="37" cy="-30" r="1.8" fill="' + L + '"/>'),
    galo: (x, y, s, f) => g(x, y, s, f, '<path d="M-2 -6 V0 M6 -6 V0" stroke="#e8a64a" stroke-width="3"/><path d="M-14 -16 Q-30 -38 -20 -46 Q-16 -30 -8 -24Z" fill="#e8503a" ' + K + '/><path d="M-14 -14 Q-36 -22 -34 -32 Q-22 -26 -10 -20Z" fill="#2f7a3a" ' + K + '/>' +
      '<path d="M-16 -12 Q-18 -32 2 -32 Q16 -32 16 -18 Q16 -4 0 -4 Q-14 -4 -16 -12Z" fill="#c9773a" ' + K + '/><path d="M2 -30 Q6 -38 10 -40" stroke="' + L + '" stroke-width="2.2" fill="none"/>' +
      '<circle cx="12" cy="-40" r="7" fill="#c9773a" ' + K + '/><path d="M7 -46 q2 -8 5 -3 q3 -6 6 1Z" fill="#e8503a" ' + K + ' stroke-width="1.8"/><path d="M19 -41 l7 2 l-7 2Z" fill="#ffc83a" ' + K + ' stroke-width="1.6"/>' +
      '<path d="M15 -35 q2 6 -2 8 q-2 -4 0 -8Z" fill="#e8503a" ' + K + ' stroke-width="1.6"/><circle cx="14" cy="-41" r="1.4" fill="' + L + '"/>'),
    carneiro: (x, y, s, f) => g(x, y, s, f, D.ovelha(0, 0, 1) + '<path d="M13 -22 q-9 -1 -8 7 q2 5 7 2" fill="none" stroke="#8a5a33" stroke-width="3.6" stroke-linecap="round"/>'),
    camelo: (x, y, s, f) => D.camelo(x, y, s, f),
    leao: (x, y, s, f) => D.leao(x, y, s, f),
    ovelha: (x, y, s, f) => D.ovelha(x, y, s, f),
    serpente: (x, y, s) => D.serpente(x, y - 6 * s, s, '#6aa84f')
  };
  const NOME = { pomba: 'A pomba', jumento: 'O jumento', corvo: 'Os corvos', peixe: 'Um grande peixe', urso: 'O urso', galo: 'O galo', carneiro: 'O carneiro', camelo: 'Os camelos', leao: 'Os leões', ovelha: 'A ovelha', serpente: 'A serpente' };
  const ESC = { pomba: 2.2, jumento: 2, corvo: 2.2, peixe: 1, urso: 1.8, galo: 2, carneiro: 2.6, camelo: 1.7, leao: 1.9, ovelha: 2.8, serpente: 2.2 };
  const op = (k) => '<rect width="320" height="200" fill="#fffaf0"/><ellipse cx="160" cy="166" rx="90" ry="10" fill="#e8dcc6"/>' + A[k](k === 'peixe' ? 150 : 160, 160, ESC[k]);
  const Q = (x, y, r) => '<g class="anm-q"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fffaf0" fill-opacity=".8" stroke="#22303c" stroke-width="2.6" stroke-dasharray="6 5"/>' +
    '<text x="' + x + '" y="' + (y + r * .42) + '" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="' + (r * 1.2) + '" fill="#22303c">?</text></g>';
  const ARCA = (x, y, s) => g(x, y, s, false, '<path d="M-60 -6 Q0 -16 60 -6 V0 H-60Z" fill="#7d5130" ' + K + '/><path d="M-56 0 H56 L50 22 H-50Z" fill="#5e3a1e" ' + K + '/><rect x="-30" y="-26" width="60" height="22" fill="#8a5a32" ' + K + '/><path d="M-36 -26 L0 -40 L36 -26Z" fill="#6a4426" ' + K + '/><rect x="12" y="-22" width="10" height="9" fill="#2a1a10"/>');
  const POCO = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><ellipse cx="0" cy="-26" rx="26" ry="7" fill="#5e4a3c" ' + K + '/><path d="M-26 -26 V0 H26 V-26" fill="#b8a48a" ' + K + '/><path d="M-26 -14 H26" stroke="#8a7a62" stroke-width="2"/></g>';

  /* [animal, pergunta, explicação, referência, cena, [x, y, escala] do animal] */
  const ITENS = [
    ['pomba', 'Que ave voltou para a arca com uma folha nova de oliveira no bico?', 'Noé soltou a pomba, e ela voltou à tarde com uma folha de oliveira: as águas tinham baixado.', 'Gênesis 8:11',
      () => D.ceu('day') + D.sol(50, 40, 16) + D.nuvem(230, 40, .8) + D.mar(140, '#3a9bd8') + ARCA(130, 140, 1.4), [250, 96, 1.4]],
    ['jumento', 'Que animal falou com o profeta Balaão no caminho?', 'O anjo do Senhor estava no caminho. A jumenta viu o anjo e parou, e Deus fez a jumenta falar.', 'Números 22:28',
      () => D.ceu('day') + D.morros(120, '#c9b98a', '#b5a47a') + D.chao(150, '#d9c08a') + '<path d="M0 120 H320 M0 108 H320" stroke="#a8946e" stroke-width="10" opacity=".7"/>' + D.P(240, 186, { c: '#6a5a8a', k: 1, h: 3, d: true, a: 'aponta', s: 1.1, f: true }), [130, 182, 1.6]],
    ['corvo', 'Que aves levavam pão e carne para Elias, perto do riacho?', 'Elias ficou perto do riacho de Querite, e os corvos lhe traziam pão e carne de manhã e à tarde.', '1 Reis 17:6',
      () => D.ceu('day') + D.morros(130, '#a9d692', '#86bb6c') + D.chao(160, '#8cc56b') + '<path d="M0 176 Q160 160 320 182 V200 H0Z" fill="#4aa3d8"/>' + D.pedra(220, 160, 16) + D.P(250, 162, { c: '#8a6a4a', b: '#5e4a3c', k: 1, h: 3, d: true, a: 'cima', s: 1 }), [130, 70, 1.4]],
    ['peixe', 'Quem engoliu o profeta Jonas quando ele foi jogado no mar?', 'O Senhor fez um grande peixe engolir Jonas, e ele ficou três dias e três noites dentro do peixe.', 'Jonas 1:17',
      () => '<rect width="320" height="200" fill="url(#g-storm)"/>' + D.nuvemEscura(80, 30, 1) + D.mar(70, '#2c5f8f') + '<rect y="80" width="320" height="120" fill="#1f4f7a" opacity=".5"/>' + D.barco(250, 70, .7) + D.P(110, 120, { c: '#7a9a5a', k: 1, h: 1, d: true, a: 'cima', s: .9 }), [160, 196, 1.1]],
    ['urso', 'Davi defendeu as ovelhas do pai de um leão e de que outro animal?', 'Davi contou ao rei Saul que, como pastor, já tinha livrado as ovelhas de um leão e de um urso.', '1 Samuel 17:34-35',
      () => D.ceu('day') + D.morros(120, '#a9d692', '#86bb6c') + D.chao(150, '#8cc56b') + D.ovelha(60, 180, 1.2) + D.ovelha(96, 186, 1) + D.leao(290, 186, .8, true) + D.P(150, 186, { c: '#c96f4a', k: 1, h: 1, a: 'aponta', s: 1.1 }), [228, 186, 1.2]],
    ['galo', 'Que animal cantou depois que Pedro negou Jesus três vezes?', 'Pedro negou Jesus três vezes, e logo o galo cantou. Pedro lembrou das palavras de Jesus e chorou.', 'Mateus 26:74-75',
      () => '<rect width="320" height="200" fill="url(#g-night)"/>' + D.lua(270, 40) + D.estrelas(20, 7, 90) + D.chao(160, '#6a5a4a') + '<rect x="0" y="86" width="320" height="74" fill="#8a7a62"/><path d="M0 86 H320" stroke="#22303c" stroke-width="3"/>' + D.fogo(120, 176, .9) + D.P(70, 184, { c: '#5a7a9a', b: '#a0702c', k: 1, h: 2, d: true, a: 'ora', s: 1.1 }), [220, 86, 1.3]],
    ['carneiro', 'O que Deus deu a Abraão para oferecer no lugar do filho Isaque?', 'Abraão olhou e viu um carneiro preso pelos chifres num arbusto. Deus mesmo providenciou a oferta.', 'Gênesis 22:13',
      () => D.ceu('dawn') + D.morros(130, '#c9b98a', '#b5a47a') + D.chao(160, '#d9c08a') + D.pedra(90, 176, 14) + D.pedra(112, 176, 12) + D.P(70, 186, { c: '#c98a52', u: '#e8dcc6', k: 1, h: 3, d: '#e8e2d6', a: 'cima', s: 1.1 }) + D.P(140, 188, { c: '#3aa6dd', k: 1, h: 0, s: .85 }) + D.arbusto(252, 178, 1.6), [252, 166, 1.5]],
    ['camelo', 'Rebeca deu água ao servo de Abraão e também a quem?', 'No poço, Rebeca disse: "Vou tirar água também para os seus camelos." Assim o servo soube que ela era a escolhida.', 'Gênesis 24:19',
      () => D.ceu('desert') + D.morros(130, '#e8c890', '#d9b070') + D.chao(160, '#e8d5a8') + POCO(120, 176) + D.P(80, 188, { c: '#c94f8a', m: true, k: 1, h: 2, a: 'segura', s: 1.1 }) + D.palmeira(30, 170, .8), [236, 186, 1.5]],
    ['leao', 'Que animais estavam na cova com Daniel?', 'Daniel foi jogado na cova dos leões, mas Deus mandou o seu anjo e fechou a boca dos leões.', 'Daniel 6:22',
      () => '<rect width="320" height="200" fill="#3a2e28"/><path d="M0 0 H320 V50 Q160 20 0 50Z" fill="#5a4a3c"/><circle cx="160" cy="22" r="14" fill="#9fd4f5" stroke="#22303c" stroke-width="3"/>' + D.chao(176, '#6a5644') + D.P(110, 186, { c: '#3a6aa0', b: '#c9a24a', k: 2, h: 0, d: true, a: 'ora', s: 1.2 }) + D.P(170, 150, { c: '#fff', w: true, l: true, k: 1, a: 'abertos', s: .9 }), [250, 188, 1.3]],
    ['ovelha', 'Na parábola de Jesus, o pastor deixou as noventa e nove e foi procurar uma...', 'O pastor procurou a ovelha perdida até encontrá-la. Há alegria no céu por um pecador que se arrepende.', 'Lucas 15:4',
      () => D.ceu('day') + D.morros(110, '#a9d692', '#86bb6c') + D.chao(150, '#8cc56b') + D.pedra(220, 156, 18, '#b8ab96') + D.arbusto(270, 170, 1.4) + D.P(80, 186, { c: '#c96f4a', b: '#7a4a24', k: 1, h: 3, d: true, a: 'cajado', s: 1.1 }), [228, 152, 1.3]],
    ['serpente', 'Que animal enganou Eva no jardim do Éden?', 'A serpente enganou Eva, e o pecado entrou no mundo. Mas Deus prometeu que um descendente da mulher esmagaria a cabeça da serpente.', 'Gênesis 3:1',
      () => D.ceu('day') + D.morros(120, '#b7dfa0', '#6fbf5f') + D.chao(150, '#8cc56b') + D.arvore(190, 168, 1.5, '#e8503a') + D.arbusto(40, 186, 1.2) + D.P(110, 188, { c: '#7cc36b', m: 1, h: 2, a: 'aponta', s: 1.1 }), [212, 104, 1.1]]
  ];

  function iniciar(el, c) {
    const { T } = c;
    const nv = c.nivel();
    const lista = c.sortear(ITENS, [6, 8, 10][nv]);
    const nOps = [3, 4, 4][nv];
    let erros = 0;
    (async () => {
      await Painel.conversa(el, { arte: D.ceu('day') + D.morros(120, '#a9d692', '#86bb6c') + D.chao(150, '#8cc56b') + D.leao(70, 180, 1) + D.ovelha(130, 176, 1.2) + D.jumento(190, 182, 1) + D.camelo(262, 182, 1) + D.pomba(120, 70, .9) + A.corvo(230, 80, 1),
        titulo: T('Animais da Bíblia'), fala: T('Em cada história falta um animal. Olhe a cena, leia a pergunta e escolha o animal certo.'), botao: T('Começar') });
      for (let i = 0; i < lista.length; i++) {
        if (!c.vivo()) return;
        const [k, perg, expl, ref, cena, p] = lista[i];
        const outros = c.sortear(Object.keys(A).filter((x) => x !== k), nOps - 1);
        const ops = [k].concat(outros);
        const r = 26 * p[2];
        erros += await Painel.escolha(el, { topo: Painel.placar([[T('Animal'), (i + 1) + '/' + lista.length], [T('Erros'), erros]]),
          arte: cena() + Q(p[0], p[1] - (k === 'pomba' || k === 'corvo' ? 6 : 22) * p[2], r), pergunta: T(perg),
          opcoes: ops.map((x) => ({ t: T(NOME[x]), svg: op(x) })), certa: 0, explica: T(expl), ref,
          seguir: i < lista.length - 1 ? T('Próximo animal') : T('Continuar'),
          aoAcertar: () => { const a = el.querySelector('.jg-arte'); a.innerHTML = D.cena(cena() + A[k](p[0], p[1], p[2]), T(NOME[k])); a.classList.add('completa'); } });
      }
      if (!c.vivo()) return;
      c.final({ estrelas: erros <= 1 ? 3 : erros <= 4 ? 2 : 1,
        arte: D.ceu('day') + D.arcoiris(160, 170, 140) + D.morros(130, '#a9d692', '#86bb6c') + D.chao(160, '#8cc56b') + D.leao(60, 186, .9) + D.ovelha(110, 184, 1.1) + D.camelo(170, 186, .9) + D.jumento(236, 188, .9) + A.galo(290, 188, .9) + D.pomba(160, 60, .8),
        titulo: T('Animais da criação'), texto: T('Você reconheceu {n} animais das histórias da Bíblia, com {e} erros. Deus fez cada um deles e cuida de todos.', { n: lista.length, e: erros }),
        verso: T('Quantas são as tuas obras, Senhor! Fizeste todas com sabedoria.'), ref: 'Salmos 104:24', deNovo: () => iniciar(el, c) });
    })();
  }
  return { iniciar, parar() { } };
})());
